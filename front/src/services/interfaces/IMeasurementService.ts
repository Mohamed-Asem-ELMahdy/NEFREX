import { Measurement, MeasurementResponse } from "@/types/Measurement";

export interface IMeasurementService {
    getAll(): Promise<MeasurementResponse[]>;
    getById(id: string): Promise<MeasurementResponse>;
    create(data: Partial<Measurement>): Promise<MeasurementResponse>;
    update(id: string, data: Partial<Measurement>): Promise<MeasurementResponse>;
    delete(id: string): Promise<void>;
}
