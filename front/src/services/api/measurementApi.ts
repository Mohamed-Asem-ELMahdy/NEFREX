import { Measurement } from "@/types/Measurement";
import { IMeasurementService } from "../interfaces/IMeasurementService";
import { fetchClient } from "@/utils/fetchClient";
import { END_POINTS } from "@/../endpoints";
const API_ENDPOINT = END_POINTS.MEASUREMENTS;
export class MeasurementApiClient implements IMeasurementService {
    async getAll(): Promise<Measurement[]> {
        console.log("Getting all from client");
        return await fetchClient(API_ENDPOINT.GET_ALL);
    }
    async getById(id: string): Promise<Measurement> {
        return await fetchClient(`${API_ENDPOINT.MAIN}/${id}`);
    }

    async create(data: Partial<Measurement>): Promise<Measurement> {
        // TODO add the type again when back add it to the model call with data not tempData
        //const {status, ...tempData} = data;
        console.log("Creating new measurement (client)");
        return await fetchClient(API_ENDPOINT.CREATE, {
            method: "POST",
            body: JSON.stringify(data),
        });
    }

    async update(id: string, data: Partial<Measurement>): Promise<Measurement> {
        console.log("Updating measurement (client)");
        return await fetchClient(`${API_ENDPOINT.MAIN}/${id}`, {
            method: "PUT",
            body: JSON.stringify(data),
        });
    }

    async delete(id: string): Promise<void> {
        console.log("Deleting measurement (client)");
        return await fetchClient(`${API_ENDPOINT.MAIN}/${id}`, {
            method: "DELETE",
        });
    }
}
