import { KPIResponse } from "@/types/KPI";
import KPICard from "./KPICard";
import { KPICommandsMap } from "@/commands/kpiCommands";
import { Loader2, AlertCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

interface KPIGridProps {
    data: KPIResponse[];
    loading: boolean;
    error: Error | null;
    commands: KPICommandsMap;
}
export default function KPIGrid({ data, loading, error, commands }: KPIGridProps) {
    const { t: _ } = useTranslation();

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-64 text-slate-400 gap-3">
                <Loader2 className="animate-spin text-brand-accent" size={32} />
                <p className="text-sm font-medium">{_("loading_data")}</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-red-500 bg-red-50/50 rounded-2xl border border-red-100">
                <AlertCircle size={32} className="mb-2" />
                <p>{_("error_loading")}</p>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="flex flex-col justify-center items-center h-64 text-slate-400 gap-3">
                <p className="text-sm font-medium">{_("no_kpis_found")}</p>
            </div>
        );
    }
    // TODO do bulk calculate for kpis instead of calculating each one individually
    return (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(275px,1fr))] gap-6">
            {data.map((kpi) => (
                <div key={kpi.code}>
                    <KPICard kpi={kpi} commands={commands} />
                </div>
            ))}
        </div>
    );
}
