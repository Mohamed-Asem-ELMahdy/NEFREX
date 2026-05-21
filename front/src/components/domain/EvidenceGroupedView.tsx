import { EvidenceResponse } from "@/types/Evidence";
import { EvidenceCommandsMap } from "@/commands/evidenceCommands";
import { useMemo } from "react";
import CollapsibleSection from "../ui/CollapsibleSection";
import Button from "../ui/Button";
import EvidenceCard from "./EvidenceCard";
import { useTranslation } from "react-i18next";
import { Link2, Plus, Unlink } from "lucide-react";
import { getObservationLabel } from "@/utils/observation";

const linkedIcon = (
    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
        <Link2 size={16} className="text-emerald-600" />
    </div>
);

const unlinkedIcon = (
    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
        <Unlink size={16} className="text-gray-400" />
    </div>
);

export default function EvidenceGroupedView({
    data,
    commands,
    onFastAdd,
}: {
    data: EvidenceResponse[];
    commands: EvidenceCommandsMap;
    onFastAdd?: (observationId: string) => void;
}) {
    const { t: _ } = useTranslation();

    const groups = useMemo(() => {
        const map = new Map<string, { label: string; items: EvidenceResponse[] }>();
        const unlinked: EvidenceResponse[] = [];

        data.forEach((ev) => {
            if (ev.observation) {
                const key = ev.observation.id;
                if (!map.has(key)) {
                    map.set(key, {
                        label: `${ev.observation.variable} (${ev.observation.academic_term})`,
                        items: [],
                    });
                }
                map.get(key)!.items.push(ev);
            } else {
                unlinked.push(ev);
            }
        });

        return { linked: Array.from(map.entries()), unlinked };
    }, [data]);

    return (
        <div className="space-y-8">
            {/* Linked groups */}
            {groups.linked.map(([obsId, group], sectionIdx) => (
                <ShowGroup
                    group={group.items}
                    label={group.label}
                    commands={commands}
                    sectionIdx={sectionIdx}
                    icon={linkedIcon}
                    key={obsId}
                    observation_id={obsId}
                    headerRight={
                        <Button
                            mode="fab"
                            variant="link"
                            size="s"
                            shape="circle"
                            icon={Plus}
                            className="transition-all duration-300 transform origin-center hover:rotate-90 hover:scale-115"
                            onClick={(e: React.MouseEvent) => {
                                e.stopPropagation();
                                onFastAdd?.(obsId);
                            }}
                        >
                            {null}
                        </Button>
                    }
                />
            ))}

            {/* Unlinked group */}
            {groups.unlinked.length > 0 && (
                <ShowGroup
                    group={groups.unlinked}
                    label={"unlinked_evidence"}
                    commands={commands}
                    sectionIdx={groups.linked.length}
                    icon={unlinkedIcon}
                />
            )}
        </div>
    );
}

interface ShowGroupProps {
    group: EvidenceResponse[];
    label: string;
    commands: EvidenceCommandsMap;
    sectionIdx: number;
    icon: React.ReactNode;
    observation_id?: string;
    headerRight?: React.ReactNode;
}

function ShowGroup({
    group,
    label,
    commands,
    sectionIdx,
    icon,
    observation_id,
    headerRight,
}: ShowGroupProps) {
    const { t: _ } = useTranslation();
    // this logic should be changed once we handle language for observations!
    return (
        <div
            className="animate-section"
            style={{ "--section-idx": sectionIdx } as React.CSSProperties}
        >
            <CollapsibleSection
                storageKey={`evidence_group_${observation_id ? observation_id : "unlinked"}`}
                title={observation_id ? getObservationLabel(label) : _(label)}
                countText={group.length.toString()}
                icon={icon}
                headerRight={headerRight}
            >
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                    {group.map((evidence, idx) => (
                        <div
                            key={evidence.id}
                            className="animate-card"
                            style={{ "--card-idx": idx } as React.CSSProperties}
                        >
                            <EvidenceCard evidence={evidence} commands={commands} />
                        </div>
                    ))}
                </div>
            </CollapsibleSection>
        </div>
    );
}
