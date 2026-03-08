import { Measurement, MeasurementResponse } from "@/types/Measurement";
import { MeasurementMock } from "@/services/mock/measurementMock";
import { MeasurementApiClient } from "@/services/api/measurementApi";
import { IMeasurementService } from "./interfaces/IMeasurementService";
import { SelectOption } from "@/types/common";
import { Status } from "@/types/enums";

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

export const getMeasurements = async (): Promise<MeasurementResponse[]> => {
    return await measurementService.getAll();
};

export const editMeasurement = async ({
    id,
    data,
}: {
    id: string;
    data: Partial<Measurement>;
}): Promise<void> => {
    await measurementService.update(id, data);
};

export const getMeasurementById = async (id: string): Promise<MeasurementResponse> => {
    return await measurementService.getById(id);
};
export const activateMeasurement = async (id: string): Promise<void> => {
    const measurement = await getMeasurementById(id);
    const newMeasurement = { ...measurement, status: Status.ACTIVE };
    await editMeasurement({ id, data: newMeasurement });
};

export const deactivateMeasurement = async (id: string): Promise<void> => {
    const measurement = await getMeasurementById(id);
    const newMeasurement = { ...measurement, status: Status.INACTIVE };

    await editMeasurement({ id, data: newMeasurement });
};
export const deleteMeasurement = async (id: string): Promise<void> => {
    await measurementService.delete(id);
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
