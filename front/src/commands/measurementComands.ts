import { Measurement } from "@/types/Measurement";

type MeasurementCommandContext = {
    openEditModal: (measurement: Measurement) => void;
    deleteMeasurement: (measurement: Measurement) => Promise<void>;
    activateMeasurement: (measurement: Measurement) => Promise<void>;
    deactivateMeasurement: (measurement: Measurement) => Promise<void>;
};

type Command = {
    execute: (m: Measurement) => Promise<void>;
    requiresConfirmation?: boolean;
    confirmMessage?: (m: Measurement) => string;
};

export const measurmentCommands = (context: MeasurementCommandContext) => {
    return {
        edit: {
            execute: context.openEditModal,
        } as Command,
        delete: {
            execute: async (m: Measurement) => {
                await context.deleteMeasurement(m);
            },
            requiresConfirmation: true,
            confrmMessage: (m: Measurement) => `Are you sure you want to delete ${m.name}?`,
        } as Command,

        activate: {
            execute: async (m: Measurement) => {
                await context.activateMeasurement(m);
            },
        } as Command,
        deactivate: {
            execute: async (m: Measurement) => {
                await context.deactivateMeasurement(m);
            },
        } as Command,
    };
};

export type MeasurementCommands = keyof ReturnType<typeof measurmentCommands>;
