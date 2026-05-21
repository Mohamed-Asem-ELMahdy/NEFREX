import { EvidenceResponse, EvidenceViewMode } from "@/types/Evidence";
import { EvidenceCommandsMap } from "@/commands/evidenceCommands";
import GroupedView from "./EvidenceGroupedView";
import LoadingView from "../ui/LoadingView";
import ErrorView from "../ui/ErrorView";
import { Folder } from "lucide-react";
import ListView from "./EvidenceListView";
import CardView from "./EvidenceCardView";
import { useTranslation } from "react-i18next";

interface EvidenceGridProps {
    data: EvidenceResponse[];
    loading: boolean;
    error: Error | null;
    commands: EvidenceCommandsMap;
    viewMode: EvidenceViewMode;
    onFastAdd?: (observationId: string) => void;
}

export default function EvidenceGrid({
    data,
    loading,
    error,
    commands,
    viewMode,
    onFastAdd,
}: EvidenceGridProps) {
    const { t: _ } = useTranslation();

    if (loading) return <LoadingView />;
    if (error) return <ErrorView message={error.message || _("error_loading")} />;

    if (data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-4">
                    <span className="text-3xl">
                        <Folder size={32} />
                    </span>
                </div>
                <p className="text-sm font-semibold text-gray-600 mb-1">
                    {_("no_evidences") || "No evidences found"}
                </p>
                <p className="text-xs text-gray-400">
                    {_("upload_first_evidence") || "Upload your first evidence to get started."}
                </p>
            </div>
        );
    }

    switch (viewMode) {
        case "list":
            return <ListView data={data} commands={commands} />;
        case "grouped":
            return <GroupedView data={data} commands={commands} onFastAdd={onFastAdd} />;
        case "cards":
        default:
            return <CardView data={data} commands={commands} />;
    }
}
