import {
    EvidenceResponse,
    EvidenceUploadPayload,
    EvidenceUpdatePayload,
    EvidenceFilters,
} from "@/types/Evidence";
import { fetchClient } from "@/utils/fetchClient";
import { END_POINTS } from "@/../endpoints";

const API = END_POINTS.EVIDENCES;

export class EvidenceApiClient {
    async getAll(filters?: EvidenceFilters): Promise<EvidenceResponse[]> {
        let url = API.GET_ALL;
        if (filters) {
            const params = new URLSearchParams();
            for (const [key, value] of Object.entries(filters)) {
                if (value !== null && value !== undefined) {
                    params.set(key, String(value));
                }
            }
            const qs = params.toString();
            if (qs) url += `?${qs}`;
        }
        const response = (await fetchClient(url)) as { data: EvidenceResponse[] };
        return response.data;
    }

    async getById(id: string): Promise<EvidenceResponse> {
        const response = (await fetchClient(API.GET_BY_ID.replace("{id}", id))) as {
            data: EvidenceResponse;
        };
        return response.data;
    }

    async upload(payload: EvidenceUploadPayload): Promise<EvidenceResponse> {
        const formData = new FormData();
        for (const [key, value] of Object.entries(payload)) {
            if (value !== null && value !== undefined) {
                if (value instanceof Blob) {
                    formData.append(key, value);
                } else {
                    formData.append(key, String(value));
                }
            }
        }
        const response = (await fetchClient(API.CREATE, {
            method: "POST",
            body: formData,
        })) as { data: EvidenceResponse };
        return response.data;
    }

    async update(id: string, data: EvidenceUpdatePayload): Promise<EvidenceResponse> {
        const response = (await fetchClient(API.UPDATE.replace("{id}", id), {
            method: "PATCH",
            body: JSON.stringify(data),
        })) as { data: EvidenceResponse };
        return response.data;
    }

    async delete(id: string): Promise<void> {
        await fetchClient(API.DELETE.replace("{id}", id), {
            method: "DELETE",
        });
    }
}
