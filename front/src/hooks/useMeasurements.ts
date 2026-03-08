import { useQuery } from "@tanstack/react-query";
import {
    getMeasurements,
    deleteMeasurement,
    editMeasurement,
    addMeasurement,
    activateMeasurement,
    deactivateMeasurement,
} from "@/services/MeasurementService";
import { MeasurementResponse } from "@/types/Measurement";
import { useMemo } from "react";
import { createMutation } from "./mutationFactory";
import { Status } from "@/types/enums";
export const useMeasurements = () => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["measurements"],
        queryFn: getMeasurements,
    });

    return {
        measurements: data || [],
        isLoading,
        isError,
        error,
    };
};

export const useDeleteMeasurement = createMutation(deleteMeasurement, ["measurements"]);
export const useEditMeasurement = createMutation(editMeasurement, ["measurements"]);
export const useAddMeasurement = createMutation(addMeasurement, ["measurements"]);
export const useActivateMeasurement = createMutation(activateMeasurement, ["measurements"]);
export const useDeactivateMeasurement = createMutation(deactivateMeasurement, ["measurements"]);

export const useMeasurementsFilter = (measurements: MeasurementResponse[]) => {
    return useMemo(() => {
        const activeMeasurements = measurements.filter((m) => m.status === Status.ACTIVE);
        const inactiveMeasurements = measurements.filter((m) => m.status !== Status.ACTIVE);
        return { activeMeasurements, inactiveMeasurements };
    }, [measurements]);
};
