import { Measurement, MeasurementResponse } from "@/types/Measurement";
import { IMeasurementService } from "../interfaces/IMeasurementService";
import { fetchClient } from "@/utils/fetchClient";
import { END_POINTS } from "@/../endpoints";
const API_ENDPOINT = END_POINTS.MEASUREMENTS;
export class MeasurementApiClient implements IMeasurementService {
    async getAll(): Promise<MeasurementResponse[]> {
        console.log("Getting all from client");
        return await fetchClient(API_ENDPOINT.GET_ALL);
    }
    async getById(id: string): Promise<MeasurementResponse> {
        return await fetchClient(API_ENDPOINT.GET_BY_ID.replace("{id}", id));
    }

    async create(data: Partial<Measurement>): Promise<MeasurementResponse> {
        console.log("Creating new measurement (client)");
        return await fetchClient(API_ENDPOINT.CREATE, {
            method: "POST",
            body: JSON.stringify(data),
        });
    }

    async update(id: string, data: Partial<Measurement>): Promise<MeasurementResponse> {
        console.log("Updating measurement (client)");
        return await fetchClient(API_ENDPOINT.UPDATE.replace("{id}", id), {
            method: "PUT",
            body: JSON.stringify(data),
        });
    }

    async delete(id: string): Promise<void> {
        console.log("Deleting measurement (client)");
        return await fetchClient(API_ENDPOINT.DELETE.replace("{id}", id), {
            method: "DELETE",
        });
    }
}
