import { IKPIService } from "./interfaces/IKPIService";
import { KPIApiClient } from "@/services/api/kpiApi";
import { KPIMock } from "@/services/mock/kpiMock";
import { Status } from "@/types/enums";
import { KPIResponse, KPIRequest, KPIValueResponse } from "@/types/KPI";
const USE_API_ENV = import.meta.env.VITE_USE_API;
const FROM_SERVER = USE_API_ENV;

const getKPIService = (): IKPIService => {
    if (FROM_SERVER == "true") {
        return new KPIApiClient();
    } else {
        return new KPIMock();
    }
};
const kpiService = getKPIService();

export const getKPIs = async (): Promise<KPIResponse[]> => {
    return await kpiService.getAll();
};

export const getKPIByCode = async (code: string): Promise<KPIResponse> => {
    return await kpiService.getByCode(code);
};

export const getKPIById = async (code: string): Promise<KPIResponse> => {
    return await kpiService.getById(code);
};

export const createKPI = async (data: KPIRequest): Promise<void> => {
    await kpiService.create(data);
};

export const updateKPI = async ({
    code,
    data,
}: {
    code: string;
    data: KPIRequest;
}): Promise<void> => {
    await kpiService.update(code, data);
};

export const deleteKPI = async (code: string): Promise<void> => {
    await kpiService.delete(code);
};

export const activateKPI = async (code: string): Promise<void> => {
    const kpi = await getKPIById(code);
    const newKPI = { ...kpi, status: Status.ACTIVE };
    await updateKPI({ code: kpi.code!, data: newKPI as KPIRequest });
};

export const deactivateKPI = async (code: string): Promise<void> => {
    const kpi = await getKPIById(code);
    const newKPI = { ...kpi, status: Status.INACTIVE };
    await updateKPI({ code: kpi.code!, data: newKPI as KPIRequest });
};

export const calcKPI = async (code: string): Promise<KPIValueResponse[]> => {
    const kpi_values = await kpiService.getKpiValue(code);
    return kpi_values;
};
