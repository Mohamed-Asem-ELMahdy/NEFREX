import { KPIResponse, KPIRequest, KPIValueResponse } from "@/types/KPI";

export interface IKPIService {
    getAll(): Promise<KPIResponse[]>;
    getById(id: string): Promise<KPIResponse>;
    create(data: Partial<KPIRequest>): Promise<KPIResponse>;
    update(code: string, data: KPIRequest): Promise<KPIResponse>;
    delete(code: string): Promise<void>;
    getByCode(code: string): Promise<KPIResponse>;
    getKpiValue(code: string): Promise<KPIValueResponse[]>;
}
