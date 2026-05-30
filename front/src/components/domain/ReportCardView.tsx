import { ReportCommandsMap } from "@/commands/reportCommands";
import ReportCard from "./ReportCard";
import { ReportResponse } from "@/types/Report";

export default function ReportCardView({
    data,
    commands,
}: {
    data: ReportResponse[];
    commands: ReportCommandsMap;
}) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {data.map((report, idx) => (
                <div
                    key={report.id}
                    className="animate-card"
                    style={{ "--card-idx": idx } as React.CSSProperties}
                >
                    <ReportCard report={report} commands={commands} />
                </div>
            ))}
        </div>
    );
}
