import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus, LayoutGrid, List, Layers } from "lucide-react";

import {
    EvidenceUpdatePayload,
    EvidenceUploadPayload,
    EvidenceViewMode,
    EvidenceFormData,
} from "@/types/Evidence";
import PageContent from "@/components/layouts/PageContent";
import EvidenceGrid from "@/components/domain/EvidenceGrid";
import EvidenceModal from "@/components/domain/EvidenceModal";
import ModuleHeader from "@/components/shared/ModuleHeader";
import {
    useEvidences,
    useDeleteEvidence,
    useUpdateEvidence,
    useUploadEvidence,
} from "@/hooks/useEvidences";
import { useModal } from "@/hooks/useModal";
import { evidenceCommands } from "@/commands/evidenceCommands";
import { downloadClient } from "@/utils/downloadClient";

const viewModes: { key: EvidenceViewMode; icon: React.ReactNode; label: string }[] = [
    { key: "cards", icon: <LayoutGrid size={20} />, label: "card_view" },
    { key: "list", icon: <List size={20} />, label: "list_view" },
    { key: "grouped", icon: <Layers size={20} />, label: "grouped_view" },
];

export default function Evidences() {
    const { t: _ } = useTranslation();
    const [viewMode, setViewMode] = useState<EvidenceViewMode>("cards");
    const [searchQuery, setSearchQuery] = useState("");

    const { evidences, isLoading, error } = useEvidences(
        searchQuery ? { display_name: searchQuery } : undefined
    );

    const modal = useModal<EvidenceFormData>();

    const deleteEvidence = useDeleteEvidence();
    const updateEvidence = useUpdateEvidence();
    const uploadEvidence = useUploadEvidence();

    const commands = useMemo(
        () =>
            evidenceCommands({
                openEditModal: modal.openForEdit,
                deleteEvidence: deleteEvidence.mutateAsync,
                onDownload: (evidence) => {
                    if (evidence.file_url) {
                        try {
                            downloadClient(
                                evidence.file_url,
                                evidence.display_name + (evidence.file_extension || "")
                            );
                        } catch (error) {
                            console.error("Failed to download evidence", error);
                            // TODO: show toast
                            throw error;
                        }
                    }
                },
            }),
        [modal.openForEdit, deleteEvidence.mutateAsync]
    );

    const handleSave = async (formData: Partial<EvidenceFormData>) => {
        try {
            if (modal.mode === "edit" && modal.editingItem) {
                await updateEvidence.mutateAsync({
                    id: modal.editingItem.id!,
                    data: formData as EvidenceUpdatePayload,
                });
            } else {
                await uploadEvidence.mutateAsync(formData as EvidenceUploadPayload);
            }
        } catch (error) {
            console.error("Failed to save evidence", error);
            throw error;
        }
    };

    const handleFastAdd = (observationId: string) => {
        modal.openForCreate({ observation_id: observationId } as Partial<EvidenceFormData>);
    };

    return (
        <>
            <PageContent isModalOpen={modal.isOpen}>
                <ModuleHeader
                    title={_!("evidences_title")}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    searchPlaceholder={_!("search_by_filename")}
                    viewModes={viewModes}
                    currentViewMode={viewMode}
                    onViewModeChange={setViewMode}
                    primaryActionLabel={_!("add_evidence")}
                    primaryActionIcon={Plus}
                    onPrimaryAction={() => modal.openForCreate()}
                    searchResultsCount={evidences.length}
                />
                <section className="w-full">
                    <EvidenceGrid
                        loading={isLoading}
                        error={error}
                        data={evidences}
                        commands={commands}
                        viewMode={viewMode}
                        onFastAdd={handleFastAdd}
                    />
                </section>
            </PageContent>

            {/* Upload / Edit modal */}
            <EvidenceModal
                isOpen={modal.isOpen}
                onClose={modal.close}
                onSave={handleSave}
                initialData={
                    modal.editingItem
                        ? ({
                              ...modal.editingItem,
                              observation_id: modal.editingItem.observation_id || "",
                          } as Partial<EvidenceFormData>)
                        : null
                }
                isEditing={modal.mode === "edit"}
            />
        </>
    );
}
