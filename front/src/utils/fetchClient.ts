const baseURL = import.meta.env.VITE_API_URL;

export const fetchClient = async (url: string, options: RequestInit = {}) => {
    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };
    const configs = {
        ...options,
        headers,
    };
    const response = await fetch(`${baseURL}${url}/`, configs);

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
};
