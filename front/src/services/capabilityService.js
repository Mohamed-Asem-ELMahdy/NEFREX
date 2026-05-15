import { fetchClient } from "@/utils/fetchClient";
import { END_POINTS } from "@/../endpoints";

const API_ENDPOINT = END_POINTS.CAPABILITIES;

export const capabilityService = {
    getAll: async () => {
        return await fetchClient(API_ENDPOINT.GET_ALL);
    },

    getByCode: async (code) => {
        const url = API_ENDPOINT.GET_BY_CODE.replace("{code}", code);
        return await fetchClient(url);
    },

    create: async (payload) => {
        return await fetchClient(API_ENDPOINT.CREATE, {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },

    update: async (code, payload) => {
        const url = API_ENDPOINT.UPDATE.replace("{code}", code);
        return await fetchClient(url, {
            method: "PATCH",
            body: JSON.stringify(payload),
        });
    },

    delete: async (code) => {
        const url = API_ENDPOINT.DELETE.replace("{code}", code);
        return await fetchClient(url, {
            method: "DELETE",
        });
    },
};
