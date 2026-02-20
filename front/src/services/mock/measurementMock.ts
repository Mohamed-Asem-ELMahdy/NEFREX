import { Measurement } from "@/types/Measurement";
import localData from "@/data/measurements.json";
import { IMeasurementService } from "../interfaces/IMeasurementService";

export class MeasurementMock implements IMeasurementService {
    private data: Measurement[] = localData as Measurement[];

    getAll = () => Promise.resolve([...this.data]);

    getById(id: string): Promise<Measurement> {
        throw Promise.resolve(this.data.filter((m) => m.id === id));
    }

    create(item: Partial<Measurement>): Promise<Measurement> {
        const fakeId = Date.now();
        console.log("Mock Service: Add", item);
        const newMeasurement: Measurement = {
            id: `${fakeId}`,
            name: item.name!,
            type: item.type!,
            status: item.status || "active",
        };
        this.data.push(newMeasurement);
        return Promise.resolve(newMeasurement);
    }

    update(id: string, data: Partial<Measurement>): Promise<Measurement> {
        this.data = this.data.map((m) => (m.id === id ? { ...m, ...data } : m));
        const newMeasurement = this.data.filter((m) => m.id === id);

        return Promise.resolve(newMeasurement[0]);
    }
    delete(id: string): Promise<void> {
        this.data = this.data.filter((m) => m.id !== id);
        return Promise.resolve();
    }
}
