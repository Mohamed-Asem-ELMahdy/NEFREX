import {
    ReportResponse,
    ReportUploadPayload,
    ReportUpdatePayload,
    ReportFilters,
} from "@/types/Report";
import { ReportApiClient } from "@/services/api/reportApi";

const reportClient = new ReportApiClient();

export const getReports = async (filters?: ReportFilters): Promise<ReportResponse[]> => {
    return await reportClient.getAll(filters);
};

export const getReportById = async (id: string): Promise<ReportResponse> => {
    return await reportClient.getById(id);
};

export const uploadReport = async (payload: ReportUploadPayload): Promise<ReportResponse> => {
    return await reportClient.upload(payload);
};

export const updateReport = async ({
    id,
    data,
}: {
    id: string;
    data: ReportUpdatePayload;
}): Promise<void> => {
    await reportClient.update(id, data);
};

export const deleteReport = async (id: string): Promise<void> => {
    await reportClient.delete(id);
};
