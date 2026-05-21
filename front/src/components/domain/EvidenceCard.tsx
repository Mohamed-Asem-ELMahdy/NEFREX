import { EvidenceResponse } from "@/types/Evidence";
import { EvidenceCommandsMap } from "@/commands/evidenceCommands";
import { Link2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getObservationLabel } from "@/utils/observation";
import AttachmentCard from "../shared/AttachmentCard";

export default function EvidenceCard({
    evidence,
    commands,
}: {
    evidence: EvidenceResponse;
    commands: EvidenceCommandsMap;
}) {
    const { t: _ } = useTranslation();

    return (
        <AttachmentCard
            attachment={evidence}
            commands={commands}
            renderTags={(attachment) => (
                <>
                    {attachment.observation ? (
                        <span className="inline-flex items-center gap-1 text-[9px] bg-emerald-50 text-emerald-600 rounded-full px-1.5 py-0.5 font-medium truncate max-w-[90px]">
                            <Link2 size={9} />
                            {getObservationLabel(attachment.observation.variable)}
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1 text-[9px] bg-gray-100 text-gray-400 rounded-full px-1.5 py-0.5 font-medium">
                            <Link2 size={9} />
                            {_("unlinked_evidence")}
                        </span>
                    )}
                </>
            )}
        />
    );
}
