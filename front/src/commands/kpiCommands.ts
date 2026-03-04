import { KPIRequest, KPIResponse } from "@/types/KPI";
import { Command } from "./command";

type KPICommandContext = {
    openEditModal: (kpi: KPIResponse) => void;
    viewKPI: (code: string) => Promise<KPIResponse>;
    updateKPI: ({ code, data }: { code: string; data: KPIRequest }) => Promise<void>;
    deleteKPI: (code: string) => Promise<void>;
    activateKPI: (code: string) => Promise<void>;
    deactivateKPI: (code: string) => Promise<void>;
};

export const kpiCommands = (context: KPICommandContext) => {
    return {
        edit: {
            execute: (kpi: KPIResponse) => context.openEditModal(kpi),
        } as Command<KPIResponse>,
        view: {
            execute: (kpi: KPIResponse) => context.viewKPI(kpi.code!),
        } as Command<KPIResponse>,
        update: {
            execute: context.updateKPI,
        } as Command<{ code: string; data: KPIRequest }>,
        delete: {
            execute: (kpi: KPIResponse) => context.deleteKPI(kpi.code!),
            requiresConfirmation: true,
            confirmMessage: (kpi: KPIResponse) =>
                `Are you sure you want to delete the KPI with code ${kpi.code}?`,
        } as Command<KPIResponse>,
        activate: {
            execute: (kpi: KPIResponse) => context.activateKPI(kpi.code!),
            requiresConfirmation: true,
            confirmMessage: (kpi: KPIResponse) =>
                `Are you sure you want to activate the KPI with code ${kpi.code}?`,
        } as Command<KPIResponse>,
        deactivate: {
            execute: (kpi: KPIResponse) => context.deactivateKPI(kpi.code!),
            requiresConfirmation: true,
            confirmMessage: (kpi: KPIResponse) =>
                `Are you sure you want to deactivate the KPI with code ${kpi.code}?`,
        } as Command<KPIResponse>,
    };
};
export type KPICommandsMap = ReturnType<typeof kpiCommands>;
