import { ReportResponse } from "@/types/Report";
import { Command } from "./command";

type ReportCommandContext = {
    openEditModal: (report: ReportResponse) => void;
    deleteReport: (id: string) => Promise<void>;
    onDownload: (report: ReportResponse) => void;
};

export const reportCommands = (context: ReportCommandContext) => {
    return {
        edit: {
            execute: context.openEditModal,
        } as Command<ReportResponse>,
        delete: {
            execute: async (r: ReportResponse) => {
                await context.deleteReport(r.id);
            },
            requiresConfirmation: true,
            confirmMessage: (r: ReportResponse) =>
                `Are you sure you want to delete "${r.display_name}"?`,
        } as Command<ReportResponse>,
        download: {
            execute: context.onDownload,
        } as Command<ReportResponse>,
    };
};

export type ReportCommandsMap = ReturnType<typeof reportCommands>;
