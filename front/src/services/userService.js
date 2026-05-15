import { fetchClient } from "@/utils/fetchClient";
import { END_POINTS } from "@/../endpoints";

const API_ENDPOINT = END_POINTS.USERS;

export const userService = {
    getAll: async () => {
        return await fetchClient(API_ENDPOINT.GET_ALL);
    },

    getById: async (id) => {
        const url = API_ENDPOINT.GET_BY_ID.replace("{id}", id);
        return await fetchClient(url);
    },

    create: async (payload) => {
        return await fetchClient(API_ENDPOINT.CREATE, {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },

    // Uncomment when backend adds these routes
    /*
    update: async (id, payload) => {
        const url = API_ENDPOINT.UPDATE.replace("{id}", id);
        return await fetchClient(url, {
            method: "PATCH",
            body: JSON.stringify(payload),
        });
    },

    delete: async (id) => {
        const url = API_ENDPOINT.DELETE.replace("{id}", id);
        return await fetchClient(url, {
            method: "DELETE",
        });
    },
    */
};
