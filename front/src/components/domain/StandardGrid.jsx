import React from "react";
import StandardCard from "./StandardCard";
import { useTranslation } from "react-i18next";
import { Loader2, AlertCircle } from "lucide-react";

export default function StandardGrid({ data, loading, error, onEdit, onToggleStatus, onDelete }) {
    const { t: _ } = useTranslation();
    // 1. DERIVED VALUES (Calculated every render)
    const standards = (data || []).sort((a, b) =>
        b.weight !== a.weight ? b.weight - a.weight : a.name.localeCompare(b.name, "ar")
    );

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
                    onClick={() => window.location.reload()}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {standards.map((item, index) => (
                <div
                    key={`${item.code}-${item.name}-${item.weight}-${item.maturity_level}-${item.description}`}
                    className="animate-card"
                    style={{ "--card-idx": index }}
                >
                    <StandardCard
                        code={item.code}
                        name={item.name}
                        weight={item.weight}
                        maturity_level={item.maturity_level}
                        description={item.description}
                        isActive={item.is_active}
                        number_of_capacities={item.capability_count}
                        number_of_indicators={0}
                        onEdit={() => onEdit(item)}
                        onToggleStatus={() => onToggleStatus(item)}
                        onDelete={() => onDelete(item.code)}
                    />
                </div>
            ))}
        </div>
    );
}
