import { KPIApiClient } from "@/services/api/kpiApi";
import { Status } from "@/types/enums";
import { KPIResponse, KPIRequest, KPIValueResponse } from "@/types/KPI";

const kpiService = new KPIApiClient();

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

export const addKPICapabilities = async ({
    code,
    capability_codes,
}: {
    code: string;
    capability_codes: string[];
}): Promise<void> => {
    await kpiService.addCapabilities(code, capability_codes);
};

export const removeKPICapabilities = async ({
    code,
    capability_codes,
}: {
    code: string;
    capability_codes: string[];
}): Promise<void> => {
    await kpiService.removeCapabilities(code, capability_codes);
};
