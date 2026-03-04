import { Measurement } from "@/types/Measurement";
import { MeasurementMock } from "@/services/mock/measurementMock";
import { MeasurementApiClient } from "@/services/api/measurementApi";
import { IMeasurementService } from "./interfaces/IMeasurementService";
import { SelectOption } from "@/types/common";

const USE_API_ENV = import.meta.env.VITE_USE_API;
const FROM_SERVER = USE_API_ENV === "true";

const getMeasurementService = (): IMeasurementService => {
    if (FROM_SERVER) {
        return new MeasurementApiClient();
    } else {
        return new MeasurementMock();
    }
};
const measurementService = getMeasurementService();

export const getMeasurements = async (): Promise<Measurement[]> => {
    return await measurementService.getAll();
};

export const editMeasurement = async (updatedMeasurement: Partial<Measurement>): Promise<void> => {
    await measurementService.update(updatedMeasurement.id!, updatedMeasurement);
};

export const activateMeasurement = async (measurement: Measurement): Promise<void> => {
    const newMeasurement = { ...measurement, status: "active" as const };

    await editMeasurement(newMeasurement);
};

export const deactivateMeasurement = async (measurement: Measurement): Promise<void> => {
    const newMeasurement = { ...measurement, status: "inactive" as const };

    await editMeasurement(newMeasurement);
};
export const deleteMeasurement = async (measurement: Measurement): Promise<void> => {
    await measurementService.delete(measurement.id);
};

export const addMeasurement = async (measurement: Partial<Measurement>): Promise<void> => {
    await measurementService.create(measurement);
};

export const getAllOptions = async (): Promise<SelectOption[]> => {
    try {
        const allMeasurements = await getMeasurements();
        return allMeasurements.map((measurement) => ({
            value: measurement.id,
            label: measurement.name,
        }));
    } catch (error) {
        console.error("Failed to fetch measurement unit options", error);
        throw error;
    }
};
