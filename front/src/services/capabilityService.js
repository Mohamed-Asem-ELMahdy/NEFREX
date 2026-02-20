const API_BASE_URL = "/api/v1/criteria/capability";

// Helper to handle consistent returns
const handleResponse = async (res) => {
    // 1. For DELETE or empty responses
    if (res.status === 204) return { success: true, data: null };

    // 2. Handle 404
    if (res.status === 404) return { success: false, status: 404, error: "Not Found" };

    // 3. Try to get the text first to see if a body actually exists
    const text = await res.text();
    const data = text ? JSON.parse(text) : null;

    // 4. Handle Errors (Non-2xx status codes)
    if (!res.ok) {
        return {
            success: false,
            status: res.status,
            data: data?.detail || data?.details || "Request failed",
        };
    }

    // 5. Success
    return { success: true, data };
};

export const capabilityService = {
    getAll: async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/`);
            return await handleResponse(res);
        } catch (err) {
            return { success: false, error: err.message };
        }
    },

    getByCode: async (code) => {
        try {
            const res = await fetch(`${API_BASE_URL}/${code}/`);
            return await handleResponse(res);
        } catch (err) {
            return { success: false, error: err.message };
        }
    },

    create: async (payload) => {
        try {
            const res = await fetch(`${API_BASE_URL}/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            return await handleResponse(res);
        } catch (err) {
            return { success: false, error: err.message };
        }
    },

    update: async (code, payload) => {
        try {
            const res = await fetch(`${API_BASE_URL}/${code}/`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            return await handleResponse(res);
        } catch (err) {
            return { success: false, error: err.message };
        }
    },

    delete: async (code) => {
        try {
            const res = await fetch(`${API_BASE_URL}/${code}/`, { method: "DELETE" });
            return await handleResponse(res);
        } catch (err) {
            return { success: false, error: err.message };
        }
    },
};
