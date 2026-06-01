import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import { useModal } from "@/hooks/useModal";
import { Plus } from "lucide-react";
import { KPIRequest, KPIResponse } from "@/types/KPI";
import PageContent from "@/components/layouts/PageContent";
import {
    useActivateKPI,
    useDeactivateKPI,
    useDeleteKPI,
    useKPIs,
    useAddKPI,
    useUpdateKPI,
} from "@/hooks/useKPI";
import KPIGrid from "@/components/domain/KPIGrid";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/routes";
import KPIModal from "@/components/domain/KPIModal";
import { kpiCommands } from "@/commands/kpiCommands";
import { useMemo } from "react";
export default function KPIs() {
    const { t: _ } = useTranslation();
    const navigate = useNavigate();
    const modal = useModal<KPIRequest>();
    const { kpis, isLoading, error } = useKPIs();

    // Mutations
    const updateKPIMutation = useUpdateKPI();
    const deleteKPIMutation = useDeleteKPI();
    const activateKPIMutation = useActivateKPI();
    const deactivateKPIMutation = useDeactivateKPI();
    const addKpiMutation = useAddKPI();
    // Commands
    const commands = useMemo(() => {
        return kpiCommands({
            openEditModal: modal.openForEdit,
            navigateToKPI: (code) => navigate(ROUTES.KPI_VIEW(code)),
            updateKPI: updateKPIMutation.mutateAsync,
            deleteKPI: deleteKPIMutation.mutateAsync,
            activateKPI: activateKPIMutation.mutateAsync,
            deactivateKPI: deactivateKPIMutation.mutateAsync,
        });
    }, [
        navigate,
        updateKPIMutation.mutateAsync,
        deleteKPIMutation.mutateAsync,
        activateKPIMutation.mutateAsync,
        deactivateKPIMutation.mutateAsync,
        modal.openForEdit,
    ]);

    // Handlers
    const handleOpenModal = () => {
        if (modal.editingItem) {
            modal.openForEdit(modal.editingItem);
        } else {
            modal.openForCreate();
        }
    };
    const handleCloseModal = () => {
        modal.close();
    };

    const handleSave = async (formData: Partial<KPIRequest>) => {
        try {
            if (modal.editingItem) {
                await updateKPIMutation.mutateAsync({
                    code: modal.editingItem.code!,
                    data: formData as KPIRequest,
                });
            } else {
                await addKpiMutation.mutateAsync(formData as KPIRequest);
            }
        } catch (error) {
            console.error("Failed to save", error);
            throw error;
        }
    };

    return (
        <>
            <PageContent isModalOpen={modal.isOpen}>
                <section className="flex items-center justify-between items-center mb-6">
                    <Text align="right" variant="title1" weight="bold">
                        {_("kpi_title")}
                    </Text>

                    <Button
                        variant="primary"
                        icon_pos="left"
                        icon={Plus}
                        size="m"
                        shape="circle"
                        className="transition-transform hover:shadow-lg hover:-translate-y-1"
                        onClick={handleOpenModal}
                    >
                        {_("add_kpi")}
                    </Button>
                </section>
                <section className="w-full">
                    <KPIGrid
                        data={kpis as KPIResponse[]}
                        commands={commands}
                        loading={isLoading}
                        error={error}
                    />
                </section>
            </PageContent>
            <KPIModal
                isOpen={modal.isOpen}
                onClose={handleCloseModal}
                onSave={handleSave}
                initialData={modal.editingItem}
            />
        </>
    );
}
