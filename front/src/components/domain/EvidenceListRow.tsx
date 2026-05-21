import { EvidenceResponse } from "@/types/Evidence";
import { EvidenceCommandsMap } from "@/commands/evidenceCommands";
import { Link2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getObservationLabel } from "@/utils/observation";
import AttachmentListRow from "../shared/AttachmentListRow";

export default function EvidenceListRow({
    evidence,
    commands,
}: {
    evidence: EvidenceResponse;
    commands: EvidenceCommandsMap;
}) {
    const { t: _ } = useTranslation();

    return (
        <AttachmentListRow<EvidenceResponse>
            attachment={evidence}
            commands={commands}
            renderCustomColumns={(attachment) => (
                <div className="hidden md:flex items-center gap-1 text-[11px] min-w-[100px]">
                    <Link2
                        size={12}
                        className={attachment.observation ? "text-emerald-500" : "text-gray-300"}
                    />
                    <span
                        className={
                            attachment.observation
                                ? "text-emerald-700 font-medium"
                                : "text-gray-400"
                        }
                    >
                        {attachment.observation?.variable
                            ? getObservationLabel(attachment.observation.variable)
                            : _("unlinked_evidence") || "Unlinked"}
                    </span>
                </div>
            )}
        />
    );
}
