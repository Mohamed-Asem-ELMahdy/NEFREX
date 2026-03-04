import PageContent from "@/components/layouts/PageContent";
import { KPIResponse } from "@/types/KPI";
import KPICard from "./KPICard";
import { KPICommandsMap } from "@/commands/kpiCommands";

interface KPIGridProps {
    data: KPIResponse[];
    loading: boolean;
    error: Error | null;
    commands: KPICommandsMap;
}
export default function KPIGrid({ data, loading, error, commands }: KPIGridProps) {
    if (loading) {
        return (
            <PageContent>
                <div>Loading Data...</div>
            </PageContent>
        );
    }
    if (error) {
        return (
            <PageContent>
                <div>Error Loading Data: {error?.message}</div>
            </PageContent>
        );
    }

    if (data.length === 0) {
        return <div>No KPIs found</div>;
    }
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.map((kpi) => (
                <div key={kpi.code}>
                    <KPICard kpi={kpi} commands={commands} />
                </div>
            ))}
        </div>
    );
}
