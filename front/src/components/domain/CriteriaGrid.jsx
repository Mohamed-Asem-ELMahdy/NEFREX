import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import CriterionCard from "./CriterionCard";
import CriterionModal from "./CriterionModal";
import { Loader2, AlertCircle } from "lucide-react";

const fetchCriteria = async () => {
    const res = await fetch("/api/v1/criteria/criterion/");
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    return res.json();
};

export default function CriteriaGrid() {
    const [selectedCode, setSelectedCode] = useState(null);

    const { t: _ } = useTranslation();
    const {
        data: criteria,
        isLoading,
        error,
    } = useQuery({
        queryKey: ["criteria"],
        queryFn: fetchCriteria,
    });

    // Handlers
    const handleOpenModal = (code) => setSelectedCode(code);
    const handleCloseModal = () => setSelectedCode(null);
    const handleEdit = () => {
        handleCloseModal();
    };

    if (isLoading) {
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
                <button
                    onClick={() => window.location.reload()}
                    className="mt-4 text-sm underline hover:text-red-700"
                >
                    {_("retry")}
                </button>
            </div>
        );
    }

    const items = Array.isArray(criteria) ? criteria : [];
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items.map((item) => (
                    <CriterionCard
                        key={item.id}
                        code={item.code}
                        name={item.name}
                        performance={item.score}
                        trend={item.trend_direction}
                        maturity_level={item.maturity_level}
                        onView={() => handleOpenModal(item.code)}
                    />
                ))}
            </div>

            {selectedCode && (
                <CriterionModal
                    code={selectedCode}
                    onClose={handleCloseModal}
                    onEdit={handleEdit}
                />
            )}
        </>
    );
}
