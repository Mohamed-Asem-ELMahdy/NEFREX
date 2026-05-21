import { EvidenceCommandsMap } from "@/commands/evidenceCommands";
import EvidenceCard from "./EvidenceCard";
import { EvidenceResponse } from "@/types/Evidence";

export default function EvidenceCardView({
    data,
    commands,
}: {
    data: EvidenceResponse[];
    commands: EvidenceCommandsMap;
}) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {data.map((evidence, idx) => (
                <div
                    key={evidence.id}
                    className="animate-card"
                    style={{ "--card-idx": idx } as React.CSSProperties}
                >
                    <EvidenceCard evidence={evidence} commands={commands} />
                </div>
            ))}
        </div>
    );
}
