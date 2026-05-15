import { useMemo } from "react";
import StandardCard from "./StandardCard";
import { useTranslation } from "react-i18next";
import { Loader2, AlertCircle } from "lucide-react";

export default function StandardGrid({
    data,
    loading,
    error,
    fetching,
    retry,
    onEdit,
    onUpdateStatus,
    onDelete,
}) {
    const { t: _, i18n } = useTranslation();
    const isAr = i18n.language === "ar";
    // 1. DERIVED VALUES (Calculated every render)
    const standards = useMemo(() => {
        return (data || []).sort((a, b) => {
            // First priority: Weight (Descending)
            if (b.weight !== a.weight) return b.weight - a.weight;

            // Second priority: Name (Alphabetical based on language)
            if (isAr) return a.name_ar.localeCompare(b.name_ar, "ar");
            return a.name.localeCompare(b.name, "en");
        });
    }, [data, isAr]);

    // Loading State UI
    if (loading)
        return (
            <div className="flex flex-col justify-center items-center h-64 text-slate-400 gap-3">
                <Loader2 className="animate-spin text-primary-500" size={32} />
                <p className="text-sm font-medium">{_("loading_data")}</p>
            </div>
        );

    // Error State UI
    if (error)
        return (
            <div className="flex flex-col items-center justify-center h-64 text-red-500 bg-red-50/50 rounded-2xl border border-red-100">
                <AlertCircle size={32} className="mb-2" />
                <p>{_("error_loading")}</p>
                <button
                    onClick={retry}
                    disabled={fetching}
                    className="mt-4 text-sm underline hover:text-red-700"
                >
                    {_("retry")}
                </button>
            </div>
        );

    // Success State but no data to show
    if (!loading && standards.length === 0) {
        return (
            <div className="text-center py-20 text-gray-400 animate-in fade-in duration-500">
                {_("no_standards_to_display")}
            </div>
        );
    }

    // Success State with data (The Grid)
    return (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(275px,1fr))] gap-6">
            {standards.map((item, index) => {
                const displayName = isAr ? item.name_ar : item.name;
                const displayDescription = isAr ? item.description_ar : item.description;

                return (
                    <div
                        key={`${item.code}-${displayName}-${item.weight}-${item.maturity_level}-${displayDescription}`}
                        className="animate-card"
                        style={{ "--card-idx": index }}
                    >
                        <StandardCard
                            code={item.code}
                            name={displayName}
                            weight={item.weight}
                            maturity_level={item.maturity_level}
                            description={displayDescription}
                            status={item.status}
                            number_of_capacities={item.capability_count}
                            number_of_indicators={0}
                            onEdit={() => onEdit(item)}
                            onToggleStatus={(nextStatus) => onUpdateStatus(item.code, nextStatus)}
                            onDelete={() => onDelete(item.code)}
                        />
                    </div>
                );
            })}
        </div>
    );
}
