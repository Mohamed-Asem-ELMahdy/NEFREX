import { ReportCommandsMap } from "@/commands/reportCommands";
import ReportListRow from "./ReportListRow";
import { ReportResponse } from "@/types/Report";

export default function ReportListView({
    data,
    commands,
}: {
    data: ReportResponse[];
    commands: ReportCommandsMap;
}) {
    return (
        <div className="flex flex-col gap-2">
            {data.map((report, idx) => (
                <div
                    key={report.id}
                    className="animate-card"
                    style={{ "--card-idx": idx } as React.CSSProperties}
                >
                    <ReportListRow report={report} commands={commands} />
                </div>
            ))}
        </div>
    );
}
