import { useQuery } from "@tanstack/react-query";
import {
    activateKPI,
    deactivateKPI,
    deleteKPI,
    updateKPI,
    getKPIs,
    createKPI,
    getKPIByCode,
    calcKPI,
} from "@/services/KPIService";
import { createMutation } from "./mutationFactory";

export const useKPIs = () => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["kpis"],
        queryFn: getKPIs,
    });
    return {
        kpis: data,
        isLoading,
        isError,
        error: error,
    };
};

export const useKPIValue = (code: string, enabled: boolean = true) => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["kpi-value", code],
        queryFn: () => calcKPI(code),
        enabled: enabled,
    });
    return {
        kpiValue: data,
        isLoading,
        isError,
        error: error,
    };
};
export const useAddKPI = createMutation(createKPI, ["kpis"]);
export const useViewKPI = createMutation(getKPIByCode, ["kpis"]);
export const useDeleteKPI = createMutation(deleteKPI, ["kpis"]);
export const useActivateKPI = createMutation(activateKPI, ["kpis"]);
export const useDeactivateKPI = createMutation(deactivateKPI, ["kpis"]);
export const useUpdateKPI = createMutation(updateKPI, ["kpis"]);
