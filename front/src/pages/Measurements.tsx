import { Measurement } from "@/types/Measurement";
import MeasurementCard from "@/components/domain/MeasurementCard";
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
import { measurmentCommands, MeasurementCommands } from "@/commands/measurementComands";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export default function Measurements() {
    const { t: _ } = useTranslation();
    const { measurements, isLoading, isError } = useMeasurements();
    const modal = useModal<Measurement>();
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

    // handle actions
    const handleAction = async (actionType: MeasurementCommands, measurement: Measurement) => {
        console.log(`Action ${actionType} on measurement ${measurement.id}`);

        const command = commands[actionType];

        try {
            await command.execute(measurement);
        } catch (error) {
            console.log(`${actionType} failed: ${error}`);
        }
    };

    const handleSave = async (measurement: Partial<Measurement>) => {
        console.log("Save Measurement", measurement);
        try {
            if (modal.editingItem) {
                const newMeasurement = { ...modal.editingItem, ...measurement } as Measurement;
                await editMeasurement.mutateAsync(newMeasurement);
            } else {
                await addMeasurement.mutateAsync(measurement);
            }
        } catch (error) {
            console.log(`Failed while saving ${error}`);
            throw error;
        }
    };

    if (isError) {
        return <div className="p-10 text-red-500">{_("error_loading")}</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-8 transition-all duration-300">
            <div className="flex flex-col">
                <div className="flex items-center justify-between items-center mb-6">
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
                </div>
                {isLoading && <p className="text-gray-500">{_("loading_your_data")}</p>}

                {!isLoading && sortedMeasurements.length === 0 && (
                    <p className="text-gray-500">{_("no_active_measurements")}</p>
                )}

                {!isLoading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-top-2 duration-300">
                        {sortedMeasurements.map((item) => (
                            <MeasurementCard
                                key={item.id}
                                measurement={item}
                                onAction={handleAction}
                            />
                        ))}
                    </div>
                )}
            </div>

            <MeasurementModal
                initialData={modal.editingItem}
                isOpen={modal.isOpen}
                onClose={modal.close}
                onSave={handleSave}
            />
        </div>
    );
}
