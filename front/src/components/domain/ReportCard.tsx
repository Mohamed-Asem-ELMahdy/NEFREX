import { ReportResponse } from "@/types/Report";
import { ReportCommandsMap } from "@/commands/reportCommands";
import { Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";
import AttachmentCard from "../shared/AttachmentCard";

export default function ReportCard({
    report,
    commands,
}: {
    report: ReportResponse;
    commands: ReportCommandsMap;
}) {
    const { t: _ } = useTranslation();

    return (
        <AttachmentCard
            attachment={report}
            commands={commands}
            renderTags={(attachment) => (
                <>
                    {attachment.report_date ? (
                        <span className="inline-flex items-center gap-1 text-[9px] bg-blue-50 text-blue-600 rounded-full px-1.5 py-0.5 font-medium truncate max-w-[90px]">
                            <Calendar size={9} />
                            {new Date(attachment.report_date).toLocaleDateString()}
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1 text-[9px] bg-gray-100 text-gray-400 rounded-full px-1.5 py-0.5 font-medium">
                            <Calendar size={9} />
                            {_("no_date") || "No date"}
                        </span>
                    )}
                </>
            )}
        />
    );
}
