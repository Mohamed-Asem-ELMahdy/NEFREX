import { KPIResponse, KPIRequest, KPIValueResponse } from "@/types/KPI";
import { IKPIService } from "../interfaces/IKPIService";
import { fetchClient } from "@/utils/fetchClient";
import { END_POINTS } from "@/../endpoints";

const API_ENDPOINT = END_POINTS.KPIS;

export class KPIApiClient implements IKPIService {
    private client = fetchClient;

    async getAll(): Promise<KPIResponse[]> {
        return await this.client(API_ENDPOINT.GET_ALL);
    }
    async getByCode(code: string): Promise<KPIResponse> {
        return await this.client(API_ENDPOINT.GET_BY_CODE.replace("{code}", code));
    }
    async getById(id: string): Promise<KPIResponse> {
        return await this.client(API_ENDPOINT.GET_BY_ID.replace("{id}", id));
    }
    async create(data: Partial<KPIRequest>): Promise<KPIResponse> {
        return await this.client(API_ENDPOINT.CREATE, {
            method: "POST",
            body: JSON.stringify(data),
        });
    }
    async update(code: string, data: Partial<KPIRequest>): Promise<KPIResponse> {
        return await this.client(API_ENDPOINT.UPDATE.replace("{code}", code), {
            method: "PATCH",
            body: JSON.stringify(data),
        });
    }
    async delete(code: string): Promise<void> {
        return await this.client(API_ENDPOINT.DELETE.replace("{code}", code), {
            method: "DELETE",
        });
    }

    async getKpiValue(code: string): Promise<KPIValueResponse[]> {
        return await this.client(API_ENDPOINT.CALCULATE.replace("{code}", code));
    }

    async addCapabilities(code: string, capability_codes: string[]): Promise<KPIResponse> {
        return await this.client(API_ENDPOINT.ADD_CAPABILITIES.replace("{code}", code), {
            method: "POST",
            body: JSON.stringify({ capability_codes }),
        });
    }

    async removeCapabilities(code: string, capability_codes: string[]): Promise<KPIResponse> {
        return await this.client(API_ENDPOINT.REMOVE_CAPABILITIES.replace("{code}", code), {
            method: "POST",
            body: JSON.stringify({ capability_codes }),
        });
    }
}
