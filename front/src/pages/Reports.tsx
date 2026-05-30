import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus, LayoutGrid, List } from "lucide-react";

import {
    ReportUpdatePayload,
    ReportUploadPayload,
    ReportViewMode,
    ReportFormData,
} from "@/types/Report";
import PageContent from "@/components/layouts/PageContent";
import ReportGrid from "@/components/domain/ReportGrid";
import ReportModal from "@/components/domain/ReportModal";
import ModuleHeader from "@/components/shared/ModuleHeader";
import { useReports, useDeleteReport, useUpdateReport, useUploadReport } from "@/hooks/useReports";
import { useModal } from "@/hooks/useModal";
import { reportCommands } from "@/commands/reportCommands";
import { downloadClient } from "@/utils/downloadClient";

const viewModes: { key: ReportViewMode; icon: React.ReactNode; label: string }[] = [
    { key: "cards", icon: <LayoutGrid size={20} />, label: "card_view" },
    { key: "list", icon: <List size={20} />, label: "list_view" },
];

export default function Reports() {
    const { t: _ } = useTranslation();
    const [viewMode, setViewMode] = useState<ReportViewMode>("cards");
    const [searchQuery, setSearchQuery] = useState("");

    const { reports, isLoading, error } = useReports(
        searchQuery ? { display_name: searchQuery } : undefined
    );

    const modal = useModal<ReportFormData>();

    const deleteReport = useDeleteReport();
    const updateReport = useUpdateReport();
    const uploadReport = useUploadReport();

    const commands = useMemo(
        () =>
            reportCommands({
                openEditModal: modal.openForEdit,
                deleteReport: deleteReport.mutateAsync,
                onDownload: (report) => {
                    if (report.file_url) {
                        try {
                            downloadClient(
                                report.file_url,
                                report.display_name + (report.file_extension || "")
                            );
                        } catch (error) {
                            console.error("Failed to download report", error);
                            throw error;
                        }
                    }
                },
            }),
        [modal.openForEdit, deleteReport.mutateAsync]
    );

    const handleSave = async (formData: Partial<ReportFormData>) => {
        try {
            if (modal.mode === "edit" && modal.editingItem) {
                await updateReport.mutateAsync({
                    id: modal.editingItem.id!,
                    data: formData as ReportUpdatePayload,
                });
            } else {
                await uploadReport.mutateAsync(formData as ReportUploadPayload);
            }
        } catch (error) {
            console.error("Failed to save report", error);
            throw error;
        }
    };

    return (
        <>
            <PageContent isModalOpen={modal.isOpen}>
                <ModuleHeader
                    title={_!("reports_title")}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    searchPlaceholder={_!("search_by_filename")}
                    viewModes={viewModes}
                    currentViewMode={viewMode}
                    onViewModeChange={setViewMode}
                    primaryActionLabel={_!("add_report")}
                    primaryActionIcon={Plus}
                    onPrimaryAction={() => modal.openForCreate()}
                    searchResultsCount={reports.length}
                />
                <section className="w-full">
                    <ReportGrid
                        loading={isLoading}
                        error={error}
                        data={reports}
                        commands={commands}
                        viewMode={viewMode}
                    />
                </section>
            </PageContent>

            {/* Upload / Edit modal */}
            <ReportModal
                isOpen={modal.isOpen}
                onClose={modal.close}
                onSave={handleSave}
                initialData={
                    modal.editingItem
                        ? ({
                              ...modal.editingItem,
                              report_date: modal.editingItem.report_date || "",
                          } as Partial<ReportFormData>)
                        : null
                }
                isEditing={modal.mode === "edit"}
            />
        </>
    );
}
