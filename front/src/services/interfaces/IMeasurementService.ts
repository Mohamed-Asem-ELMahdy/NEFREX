import { Measurement } from "@/types/Measurement";

export interface IMeasurementService {
    getAll(): Promise<Measurement[]>;
    getById(id: string): Promise<Measurement>;
    create(data: Partial<Measurement>): Promise<Measurement>;
    update(id: string, data: Partial<Measurement>): Promise<Measurement>;
    delete(id: string): Promise<void>;
}
