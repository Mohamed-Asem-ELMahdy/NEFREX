import { EvidenceCommandsMap } from "@/commands/evidenceCommands";
import EvidenceListRow from "./EvidenceListRow";
import { EvidenceResponse } from "@/types/Evidence";

export default function ListView({
    data,
    commands,
}: {
    data: EvidenceResponse[];
    commands: EvidenceCommandsMap;
}) {
    return (
        <div className="flex flex-col gap-2">
            {data.map((evidence, idx) => (
                <div
                    key={evidence.id}
                    className="animate-card"
                    style={{ "--card-idx": idx } as React.CSSProperties}
                >
                    <EvidenceListRow evidence={evidence} commands={commands} />
                </div>
            ))}
        </div>
    );
}
