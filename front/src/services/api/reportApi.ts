import {
    ReportResponse,
    ReportUploadPayload,
    ReportUpdatePayload,
    ReportFilters,
} from "@/types/Report";
import { fetchClient } from "@/utils/fetchClient";
import { END_POINTS } from "@/../endpoints";

const API = END_POINTS.REPORTS;

export class ReportApiClient {
    async getAll(filters?: ReportFilters): Promise<ReportResponse[]> {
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
        const response = (await fetchClient(url)) as { data: ReportResponse[] };
        return response.data;
    }

    async getById(id: string): Promise<ReportResponse> {
        const response = (await fetchClient(API.GET_BY_ID.replace("{id}", id))) as {
            data: ReportResponse;
        };
        return response.data;
    }

    async upload(payload: ReportUploadPayload): Promise<ReportResponse> {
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
        })) as { data: ReportResponse };
        return response.data;
    }

    async update(id: string, data: ReportUpdatePayload): Promise<ReportResponse> {
        const response = (await fetchClient(API.UPDATE.replace("{id}", id), {
            method: "PATCH",
            body: JSON.stringify(data),
        })) as { data: ReportResponse };
        return response.data;
    }

    async delete(id: string): Promise<void> {
        await fetchClient(API.DELETE.replace("{id}", id), {
            method: "DELETE",
        });
    }
}
