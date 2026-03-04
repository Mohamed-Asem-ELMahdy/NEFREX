import { KPIResponse, KPIRequest, KPIValueResponse } from "@/types/KPI";
import { IKPIService } from "../interfaces/IKPIService";
import localData from "@/data/kpis.json";
import { Status } from "@/types/enums";
import localKpiValueData from "@/data/kpi_value.json";

export class KPIMock implements IKPIService {
    private data: KPIResponse[] = localData as unknown as KPIResponse[];
    private kpiValueData: (KPIValueResponse & { code: string })[] =
        localKpiValueData as (KPIValueResponse & { code: string })[];
    async getAll(): Promise<KPIResponse[]> {
        return [...this.data];
    }
    async getByCode(code: string): Promise<KPIResponse> {
        return this.data.find((kpi) => kpi.code === code)!;
    }
    async getById(id: string): Promise<KPIResponse> {
        return this.data.find((kpi) => kpi.id === id)!;
    }

    async getKpiValue(code: string): Promise<KPIValueResponse[]> {
        return this.kpiValueData.filter((kpiValue) => kpiValue.code === code);
    }

    async create(data: KPIRequest): Promise<KPIResponse> {
        const fakeId = `mock-kpi-${this.data.length + 1}`;
        const newKPI: KPIResponse = {
            id: `${fakeId}`,
            code: data.code!,
            name: data.name!,
            name_ar: data.name_ar!,
            description: data.description!,
            description_ar: data.description_ar!,
            frequency: data.frequency!,
            preferred_trend: data.preferred_trend!,
            measurement_unit_id: data.measurement_unit_id!,
            formula: data.formula!,
            formula_ar: data.formula_ar!,
            status: data.status || Status.ACTIVE,
            created_at: new Date("2022-01-01"),
            target: {
                target_value: data.target?.target_value || 0,
                tolerance_low: data.target?.tolerance_low || 0,
                tolerance_high: data.target?.tolerance_high || 0,
            },
        } as KPIResponse;
        this.data.push(newKPI);
        return newKPI;
    }
    async update(code: string, data: Partial<KPIRequest>): Promise<KPIResponse> {
        const index = this.data.findIndex((k) => k.code === code);
        if (index === -1) {
            throw new Error("KPI not found");
        }
        const updatedKPI = { ...this.data[index], ...data } as KPIResponse;
        this.data[index] = updatedKPI;

        return updatedKPI;
    }
    async delete(code: string): Promise<void> {
        this.data = this.data.filter((kpi) => kpi.code !== code);
    }
}
