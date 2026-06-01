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
    addKPICapabilities,
    removeKPICapabilities,
} from "@/services/KPIService";
import { createMutation } from "./mutationFactory";
import { Status } from "@/types/enums";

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

/**
 * Combines KPI metadata + historical calculated values into one hook.
 * Used exclusively by the KPI view page.
 */
export const useKPIDetail = (code: string) => {
    const kpiQuery = useQuery({
        queryKey: ["kpi", code],
        queryFn: () => getKPIByCode(code),
        enabled: !!code,
    });

    const isActive = kpiQuery.data?.status === Status.ACTIVE;

    const valuesQuery = useQuery({
        queryKey: ["kpi-values", code],
        queryFn: () => calcKPI(code),
        enabled: !!code && isActive,
    });

    return {
        kpi: kpiQuery.data,
        values: valuesQuery.data ?? [],
        isLoading: kpiQuery.isLoading,
        isValuesLoading: valuesQuery.isLoading,
        isActive,
        error: kpiQuery.error ?? valuesQuery.error,
    };
};

export const useAddKPI = createMutation(createKPI, ["kpis"]);
export const useViewKPI = createMutation(getKPIByCode, ["kpis"]);
export const useDeleteKPI = createMutation(deleteKPI, ["kpis"]);
export const useActivateKPI = createMutation(activateKPI, ["kpis"]);
export const useDeactivateKPI = createMutation(deactivateKPI, ["kpis"]);
export const useUpdateKPI = createMutation(updateKPI, ["kpis"]);
export const useAddKPICapabilities = createMutation(addKPICapabilities, ["kpis"]);
export const useRemoveKPICapabilities = createMutation(removeKPICapabilities, ["kpis"]);
