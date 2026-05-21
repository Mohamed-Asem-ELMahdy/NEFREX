// Use VITE_API_URL if set, otherwise use current origin (same-domain deployment)
const baseURL = import.meta.env.VITE_API_URL || window.location.origin;

// Decode JWT payload without verification (for expiry check)
const decodeToken = (token: string) => {
    try {
        const parts = token.split(".");
        if (parts.length !== 3) return null;
        const decoded = JSON.parse(atob(parts[1]));
        return decoded;
    } catch {
        return null;
    }
};

// Check if token is expired
const isTokenExpired = (token: string): boolean => {
    const decoded = decodeToken(token);
    if (!decoded || !decoded.exp) return true;
    return Date.now() >= decoded.exp * 1000;
};

// Refresh the access token
const refreshAccessToken = async (): Promise<string | null> => {
    const refreshToken = localStorage.getItem("refresh_token");
    if (!refreshToken) return null;

    try {
        const response = await fetch(new URL("api/v1/users/token/refresh/", baseURL).href, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refresh: refreshToken }),
        });

        if (response.ok) {
            const data = await response.json();
            localStorage.setItem("access_token", data.access);
            return data.access;
        }
    } catch (error) {
        console.error("Token refresh failed:", error);
    }

    return null;
};
export interface FetchClientOptions extends RequestInit {
    responseType?: "json" | "blob";
}
// TODO make fetch client class as we can implement multiple clients with different base URLs
export const fetchClient = async (
    url: string,
    options: FetchClientOptions = {},
    retryCount = 0
): Promise<unknown> => {
    // Public endpoints that don't require authentication
    const publicEndpoints = ["api/v1/users/login", "api/v1/users/register"];
    const isPublicEndpoint = publicEndpoints.some(
        (endpoint) => url === endpoint || url.startsWith(endpoint + "/")
    );

    let accessToken = localStorage.getItem("access_token");

    // Skip token expiry check for public endpoints (login, register)
    // because they don't need authentication
    if (!isPublicEndpoint && accessToken && isTokenExpired(accessToken)) {
        const newToken = await refreshAccessToken();
        if (newToken) {
            accessToken = newToken;
        } else {
            // Token refresh failed, clear tokens and redirect to login
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            window.location.href = "/login";
            return null;
        }
    }

    const isFormData = options.body instanceof FormData;

    const headers: Record<string, string> = {};

    // Only set Content-Type for non-FormData requests;
    // for FormData the browser auto-sets it with the multipart boundary
    if (!isFormData) {
        headers["Content-Type"] = "application/json";
    }

    // Merge in any custom headers from options, excluding Authorization
    if (options.headers && typeof options.headers === "object") {
        Object.entries(options.headers).forEach(([key, value]) => {
            if (key.toLowerCase() !== "authorization") {
                headers[key] = value as string;
            }
        });
    }

    // Add authorization header only for non-public endpoints
    if (accessToken && !isPublicEndpoint) {
        headers["Authorization"] = `Bearer ${accessToken}`;
    }

    const configs: RequestInit = {
        ...options,
        headers,
    };

    const fullUrl = new URL(url, baseURL).href;
    const response = await fetch(fullUrl, configs);

    // Handle 401 Unauthorized - token might have expired mid-request
    // Skip this for public endpoints (login, register should not get 401)
    if (response.status === 401 && retryCount === 0 && !isPublicEndpoint) {
        const newToken = await refreshAccessToken();
        if (newToken) {
            // Retry the request with the original options so custom headers are preserved.
            // Authorization will be rebuilt from the refreshed token and is already excluded
            // from caller-provided headers during header merging above.
            return fetchClient(url, options, 1);
        } else {
            localStorage.removeItem("access_token");
            window.location.href = "/login";
            return;
        }
    }

    // Parse response body for both success and error responses
    let data: unknown;
    try {
        if (!response.ok) {
            const response_text = await response.text();
            data = response_text ? JSON.parse(response_text) : null;
        } else if (options.responseType === "blob") {
            data = await response.blob();
        } else {
            const response_text = await response.text();
            data = response_text ? JSON.parse(response_text) : null;
        }
    } catch (error) {
        console.error("Failed to parse response", error);
        data = null;
    }

    // If response is not ok, throw the error data (not an Error object)
    // This preserves the field-specific error structure
    if (!response.ok) {
        // If data has field errors, throw it as-is so field errors are preserved
        if (data && typeof data === "object") {
            const error = new Error() as Error & { status: number };
            error.status = response.status;
            // Copy all properties from data to error for React Query to capture
            Object.assign(error, data);
            throw error;
        }

        const errorData = data as Record<string, unknown> | null;
        const errorMessage =
            errorData?.detail ||
            errorData?.message ||
            (data as Record<string, unknown>)?.message ||
            `HTTP error! status: ${response.status}`;
        const error = new Error(errorMessage as string) as Error & { status: number };
        error.status = response.status;
        throw error;
    }

    return data;
};
