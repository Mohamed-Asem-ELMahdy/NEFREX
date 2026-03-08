import { Measurement, MeasurementResponse } from "@/types/Measurement";
import localData from "@/data/measurements.json";
import { Status } from "@/types/enums";
import { IMeasurementService } from "../interfaces/IMeasurementService";

export class MeasurementMock implements IMeasurementService {
    private data: MeasurementResponse[] = localData as MeasurementResponse[];

    async getAll(): Promise<MeasurementResponse[]> {
        return [...this.data];
    }

    async getById(id: string): Promise<MeasurementResponse> {
        return this.data.filter((m) => m.id === id)[0];
    }

    async create(item: Partial<Measurement>): Promise<MeasurementResponse> {
        const fakeId = Date.now();
        console.log("Mock Service: Add", item);
        const newMeasurement: MeasurementResponse = {
            id: `${fakeId}`,
            name: item.name!,
            type: item.type!,
            status: item.status || Status.ACTIVE,
            name_ar: item.name_ar!,
            type_ar: item.type_ar!,
            full_name: item.name!,
        };
        this.data.push(newMeasurement);
        return newMeasurement;
    }

    async update(id: string, data: Partial<Measurement>): Promise<MeasurementResponse> {
        this.data = this.data.map((m) => (m.id === id ? { ...m, ...data } : m));
        const newMeasurement = this.data.filter((m) => m.id === id);

        return newMeasurement[0];
    }
    async delete(id: string): Promise<void> {
        this.data = this.data.filter((m) => m.id !== id);
    }
}
