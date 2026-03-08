import { MeasurementResponse, Measurement } from "@/types/Measurement";
import Button from "@/components/ui/Button";
import { Plus } from "lucide-react";
import Text from "@/components/ui/Text";
import MeasurementModal from "@/components/domain/MeasurementModal";
import {
    useMeasurements,
    useActivateMeasurement,
    useDeactivateMeasurement,
    useDeleteMeasurement,
    useEditMeasurement,
    useAddMeasurement,
} from "@/hooks/useMeasurements";
import { useModal } from "@/hooks/useModal";
import { sortMeasurements } from "@/utils/measurementsUtils";
import { measurmentCommands } from "@/commands/measurementCommands";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import PageContent from "@/components/layouts/PageContent";
import MeasurementGrid from "@/components/domain/MeasurementGrid";

export default function Measurements() {
    const { t: _ } = useTranslation();
    const { measurements, isLoading, error } = useMeasurements();
    const modal = useModal<MeasurementResponse>();
    const sortedMeasurements = sortMeasurements(measurements, "status");

    // Mutation hooks
    const deleteMeasurement = useDeleteMeasurement();
    const editMeasurement = useEditMeasurement();
    const addMeasurement = useAddMeasurement();
    const activateMeasurement = useActivateMeasurement();
    const deactivateMeasurement = useDeactivateMeasurement();

    // Command context
    const commands = useMemo(
        () =>
            measurmentCommands({
                openEditModal: modal.openForEdit,
                deleteMeasurement: deleteMeasurement.mutateAsync,
                activateMeasurement: activateMeasurement.mutateAsync,
                deactivateMeasurement: deactivateMeasurement.mutateAsync,
            }),
        [
            modal.openForEdit,
            deleteMeasurement.mutateAsync,
            activateMeasurement.mutateAsync,
            deactivateMeasurement.mutateAsync,
        ]
    );

    const handleSave = async (measurement: Partial<Measurement>) => {
        console.log("Save Measurement", measurement);
        try {
            if (modal.editingItem) {
                const newMeasurement = { ...modal.editingItem, ...measurement } as Measurement;
                await editMeasurement.mutateAsync({
                    id: modal.editingItem.id,
                    data: newMeasurement,
                });
            } else {
                await addMeasurement.mutateAsync(measurement);
            }
        } catch (error) {
            console.log(`Failed while saving ${error}`);
            throw error;
        }
    };

    return (
        <>
            <PageContent isModalOpen={modal.isOpen}>
                <section className="flex items-center justify-between items-center mb-6">
                    <Text align="right" variant="title1" weight="bold">
                        {_("measurements_title")}
                    </Text>

                    <Button
                        variant="primary"
                        icon_pos="left"
                        icon={Plus}
                        size="m"
                        shape="circle"
                        className="transition-transform hover:shadow-lg hover:-translate-y-1"
                        onClick={() => modal.openForCreate()}
                    >
                        {_("add_measurement")}
                    </Button>
                </section>
                <section className="w-full">
                    <MeasurementGrid
                        loading={isLoading}
                        error={error}
                        data={sortedMeasurements}
                        commands={commands}
                    />
                </section>
            </PageContent>

            <MeasurementModal
                initialData={modal.editingItem}
                isOpen={modal.isOpen}
                onClose={modal.close}
                onSave={handleSave}
            />
        </>
    );
}
