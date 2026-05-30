import { ReportResponse, ReportViewMode } from "@/types/Report";
import { ReportCommandsMap } from "@/commands/reportCommands";
import LoadingView from "../ui/LoadingView";
import ErrorView from "../ui/ErrorView";
import { FileText } from "lucide-react";
import ReportListView from "./ReportListView";
import ReportCardView from "./ReportCardView";
import { useTranslation } from "react-i18next";

interface ReportGridProps {
    data: ReportResponse[];
    loading: boolean;
    error: Error | null;
    commands: ReportCommandsMap;
    viewMode: ReportViewMode;
}

export default function ReportGrid({ data, loading, error, commands, viewMode }: ReportGridProps) {
    const { t: _ } = useTranslation();

    if (loading) return <LoadingView />;
    if (error) return <ErrorView message={error.message || _("error_loading")} />;

    if (data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-4">
                    <span className="text-3xl">
                        <FileText size={32} />
                    </span>
                </div>
                <p className="text-sm font-semibold text-gray-600 mb-1">
                    {_("no_reports") || "No reports found"}
                </p>
                <p className="text-xs text-gray-400">
                    {_("upload_first_report") || "Upload your first report to get started."}
                </p>
            </div>
        );
    }

    switch (viewMode) {
        case "list":
            return <ReportListView data={data} commands={commands} />;
        case "cards":
        default:
            return <ReportCardView data={data} commands={commands} />;
    }
}
