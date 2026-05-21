import { EvidenceResponse } from "@/types/Evidence";
import { Command } from "./command";

type EvidenceCommandContext = {
    openEditModal: (evidence: EvidenceResponse) => void;
    deleteEvidence: (id: string) => Promise<void>;
    onDownload: (evidence: EvidenceResponse) => void;
};

export const evidenceCommands = (context: EvidenceCommandContext) => {
    return {
        edit: {
            execute: context.openEditModal,
        } as Command<EvidenceResponse>,
        delete: {
            execute: async (e: EvidenceResponse) => {
                await context.deleteEvidence(e.id);
            },
            requiresConfirmation: true,
            confirmMessage: (e: EvidenceResponse) =>
                `Are you sure you want to delete "${e.display_name}"?`,
        } as Command<EvidenceResponse>,
        download: {
            execute: context.onDownload,
        } as Command<EvidenceResponse>,
    };
};

export type EvidenceCommandsMap = ReturnType<typeof evidenceCommands>;
