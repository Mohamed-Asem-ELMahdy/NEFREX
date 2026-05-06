import { useQuery } from "@tanstack/react-query";
import {
    getOrgUnits,
    getOrgUnitById,
    deleteOrgUnit,
    editOrgUnit,
    addOrgUnit,
    addKpisToOrgUnit,
    removeKpisFromOrgUnit,
    addUsersToOrgUnit,
    removeUsersFromOrgUnit,
} from "@/services/OrgUnitService";
import { createMutation } from "./mutationFactory";

export const useOrgUnits = () => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["orgUnits"],
        queryFn: getOrgUnits,
    });

    return {
        orgUnits: data || [],
        isLoading,
        isError,
        error,
    };
};

export const useOrgUnitById = (id: string) => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["orgUnits", id],
        queryFn: () => getOrgUnitById(id),
    });

    return {
        orgUnit: data,
        isLoading,
        isError,
        error,
    };
};

export const useAddOrgUnit = createMutation(addOrgUnit, ["orgUnits"]);
export const useEditOrgUnit = createMutation(editOrgUnit, ["orgUnits"]);
export const useDeleteOrgUnit = createMutation(deleteOrgUnit, ["orgUnits"]);
export const useAddKpisToOrgUnit = createMutation(addKpisToOrgUnit, ["orgUnits"]);
export const useRemoveKpisFromOrgUnit = createMutation(removeKpisFromOrgUnit, ["orgUnits"]);
export const useAddUsersToOrgUnit = createMutation(addUsersToOrgUnit, ["orgUnits"]);
export const useRemoveUsersFromOrgUnit = createMutation(removeUsersFromOrgUnit, ["orgUnits"]);
