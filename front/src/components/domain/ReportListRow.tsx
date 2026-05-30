import { ReportResponse } from "@/types/Report";
import { ReportCommandsMap } from "@/commands/reportCommands";
import { Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";
import AttachmentListRow from "../shared/AttachmentListRow";

export default function ReportListRow({
    report,
    commands,
}: {
    report: ReportResponse;
    commands: ReportCommandsMap;
}) {
    const { t: _ } = useTranslation();

    return (
        <AttachmentListRow<ReportResponse>
            attachment={report}
            commands={commands}
            renderCustomColumns={(attachment) => (
                <div className="hidden md:flex items-center gap-1 text-[11px] min-w-[100px]">
                    <Calendar
                        size={12}
                        className={attachment.report_date ? "text-blue-500" : "text-gray-300"}
                    />
                    <span
                        className={
                            attachment.report_date ? "text-blue-700 font-medium" : "text-gray-400"
                        }
                    >
                        {attachment.report_date
                            ? new Date(attachment.report_date).toLocaleDateString()
                            : _("no_date") || "No date"}
                    </span>
                </div>
            )}
        />
    );
}
