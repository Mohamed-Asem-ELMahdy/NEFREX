import { MeasurementResponse } from "@/types/Measurement";
import { MeasurementCommandsMap } from "@/commands/measurementCommands";
import MeasurementCard from "./MeasurementCard";
import PageContent from "../layouts/PageContent";
interface MeasurementGridProps {
    data: MeasurementResponse[];
    loading: boolean;
    error: Error | null;
    commands: MeasurementCommandsMap;
}
export default function MeasurementGrid({ data, loading, error, commands }: MeasurementGridProps) {
    if (loading) {
        return (
            <PageContent>
                <div>Loading Measurements...</div>
            </PageContent>
        );
    }
    if (error) {
        return (
            <PageContent>
                <div>Error Loading Measurements: {error?.message}</div>
            </PageContent>
        );
    }

    if (data.length === 0) {
        return (
            <PageContent>
                <div>No Measurements found</div>
            </PageContent>
        );
    }
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.map((measurement) => (
                <div key={measurement.id}>
                    <MeasurementCard measurement={measurement} commands={commands} />
                </div>
            ))}
        </div>
    );
}
