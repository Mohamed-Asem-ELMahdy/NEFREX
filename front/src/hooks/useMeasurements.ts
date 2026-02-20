import { useQuery } from "@tanstack/react-query";
import {
    getMeasurements,
    deleteMeasurement,
    editMeasurement,
    addMeasurement,
    activateMeasurement,
    deactivateMeasurement,
} from "@/services/MeasurementService";
import { Measurement } from "@/types/Measurement";
import { useMemo } from "react";
import { createMutation } from "./mutationFactory";
export const useMeasurements = () => {
    const { data, isLoading, isError } = useQuery({
        queryKey: ["measurements"],
        queryFn: getMeasurements,
    });

    return {
        measurements: data || [],
        isLoading,
        isError,
    };
};

export const useDeleteMeasurement = createMutation(deleteMeasurement, ["measurements"]);
export const useEditMeasurement = createMutation(editMeasurement, ["measurements"]);
export const useAddMeasurement = createMutation(addMeasurement, ["measurements"]);
export const useActivateMeasurement = createMutation(activateMeasurement, ["measurements"]);
export const useDeactivateMeasurement = createMutation(deactivateMeasurement, ["measurements"]);

export const useMeasurementsFilter = (measurements: Measurement[]) => {
    return useMemo(() => {
        const activeMeasurements = measurements.filter((m) => m.status === "active");
        const inactiveMeasurements = measurements.filter((m) => m.status !== "active");
        return { activeMeasurements, inactiveMeasurements };
    }, [measurements]);
};
