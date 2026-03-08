import { MeasurementResponse } from "@/types/Measurement";
import { Command } from "./command";
type MeasurementCommandContext = {
    openEditModal: (measurement: MeasurementResponse) => void;
    deleteMeasurement: (id: string) => Promise<void>;
    activateMeasurement: (id: string) => Promise<void>;
    deactivateMeasurement: (id: string) => Promise<void>;
};

export const measurmentCommands = (context: MeasurementCommandContext) => {
    return {
        edit: {
            execute: context.openEditModal,
        } as Command<MeasurementResponse>,
        delete: {
            execute: async (m: MeasurementResponse) => {
                await context.deleteMeasurement(m.id);
            },
            requiresConfirmation: true,
            confirmMessage: (m: MeasurementResponse) =>
                `Are you sure you want to delete ${m.name}?`,
        } as Command<MeasurementResponse>,

        activate: {
            execute: async (m: MeasurementResponse) => {
                await context.activateMeasurement(m.id);
            },
            requiresConfirmation: true,
            confirmMessage: (m: MeasurementResponse) =>
                `Are you sure you want to activate ${m.name}?`,
        } as Command<MeasurementResponse>,
        deactivate: {
            execute: async (m: MeasurementResponse) => {
                await context.deactivateMeasurement(m.id);
            },
            requiresConfirmation: true,
            confirmMessage: (m: MeasurementResponse) =>
                `Are you sure you want to deactivate ${m.name}?`,
        } as Command<MeasurementResponse>,
    };
};

export type MeasurementCommandsMap = ReturnType<typeof measurmentCommands>;
