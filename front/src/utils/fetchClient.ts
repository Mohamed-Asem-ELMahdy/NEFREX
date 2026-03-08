const baseURL = import.meta.env.VITE_API_URL;
// TODO make fetch client class as we can implement multiple clients with different base URLs
export const fetchClient = async (url: string, options: RequestInit = {}) => {
    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };
    const configs = {
        ...options,
        headers,
    };
    const fullUrl = new URL(url, baseURL).href;
    const response = await fetch(fullUrl, configs);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    try {
        return await response.json();
    } catch (error) {
        console.error("Failed to parse response", error);
        return null;
    }
};
