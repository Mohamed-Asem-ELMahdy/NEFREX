import { useQuery } from "@tanstack/react-query";
import { getReports, deleteReport, updateReport, uploadReport } from "@/services/ReportService";
import { ReportFilters } from "@/types/Report";
import { createMutation } from "./mutationFactory";

const QUERY_KEY = ["reports"];

export const useReports = (filters?: ReportFilters) => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: [...QUERY_KEY, filters],
        queryFn: () => getReports(filters),
    });

    return {
        reports: data || [],
        isLoading,
        isError,
        error,
    };
};

export const useDeleteReport = createMutation(deleteReport, QUERY_KEY);
export const useUpdateReport = createMutation(updateReport, QUERY_KEY);
export const useUploadReport = createMutation(uploadReport, QUERY_KEY);
