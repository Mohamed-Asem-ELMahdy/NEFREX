import { useTranslation } from "react-i18next";
import { useState, useMemo } from "react";
import CapabilityCard from "./CapabilityCard";
import Button from "../ui/Button";
import { Loader2, AlertCircle, ChevronDown, Plus } from "lucide-react";

export default function CapabilityGrid({
    data,
    loading,
    error,
    fetching,
    retry,
    onEdit,
    onUpdateStatus,
    activeStandards,
    onAddLocal,
    onDelete,
}) {
    // 1. CONSTANTS & CONFIG (Static - Move outside component)
    const { t: _, i18n } = useTranslation();
    const isAr = i18n.language === "ar";
    const getCountText = (count) => {
        if (count === 1) return _("capability_one");
        if (count === 2) return _("capability_two");
        if (count < 11) return _("capability_many", { count });
        return _("capability_other", { count });
    };

    // 2. STATES & REFS
    const [collapsedSections, setCollapsedSections] = useState({});

    // 3. DERIVED VALUES (Calculated every render)
    const groupedData = useMemo(() => {
        if (!data?.length || activeStandards.size === 0) return [];

        // 1. Single Pass: Filter and Group at the same time
        const groups = {};
        for (const item of data) {
            const criterionName = isAr ? item.criterion.name_ar : item.criterion.name;
            const criterionCode = item.criterion.code;

            // Skip if not in active standards
            if (!activeStandards.has(criterionName)) continue;

            if (!groups[criterionName]) {
                groups[criterionName] = {
                    name: criterionName,
                    code: criterionCode,
                    items: [],
                };
            }
            groups[criterionName].items.push(item);
        }

        const result = Object.keys(groups)
            .sort((a, b) => a.localeCompare(b, isAr ? "ar" : "en"))
            .map((name) => {
                const group = groups[name];
                const sortedItems = [...group.items].sort((a, b) => {
                    if (isAr) return a.name_ar.localeCompare(b.name_ar, "ar");
                    return a.name.localeCompare(b.name, "en");
                });
                return {
                    name: group.name,
                    code: group.code,
                    items: sortedItems,
                };
            });

        return result;
    }, [data, activeStandards, isAr]);

    // 4. HANDLERS
    const handleToggleSection = (name) => {
        setCollapsedSections((prev) => ({ ...prev, [name]: !prev[name] }));
    };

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
                <p>{error}</p>
                <button
                    onClick={retry}
                    disabled={fetching}
                    className="mt-4 text-sm underline hover:text-red-700"
                >
                    إعادة المحاولة
                </button>
            </div>
        );

    // Success State but no data to show
    if (!loading && groupedData.length === 0) {
        return (
            <div className="text-center py-20 text-gray-400">{_("no_capabilities_display")}</div>
        );
    }

    // Success State with data (The Grid)
    return (
        <div className="space-y-10">
            {groupedData.map(
                ({ name: criterionName, code: criterionCode, items }, sectionIndex) => {
                    const isCollapsed = collapsedSections[criterionName];

                    return (
                        <div
                            key={criterionName}
                            className="border border-brand-border rounded-[2.5rem] bg-brand-wrapper/50 p-4 md:p-6 shadow-sm animate-section"
                            style={{ "--section-idx": sectionIndex }}
                        >
                            {/* Header Container */}
                            <div
                                className={`flex justify-between items-center cursor-pointer group select-none ${!isCollapsed ? "mb-6" : "mb-0"}`}
                                onClick={() => handleToggleSection(criterionName)}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-8 bg-primary-500 rounded-full"></div>
                                    <h2 className="text-xl font-bold ltr:order-1 text-gray-800 group-hover:text-primary-500 transition-colors">
                                        {criterionName}
                                    </h2>
                                    <span className="mr-3 text-sm font-normal ltr:order-2 text-gray-500 group-hover:text-gray-600">
                                        ({getCountText(items.length)})
                                    </span>
                                </div>

                                <div className="flex items-center gap-4">
                                    <Button
                                        mode="fab"
                                        variant="link"
                                        size="s"
                                        shape="circle"
                                        icon={Plus}
                                        className="transition-all duration-300 transform origin-center hover:rotate-90 hover:scale-115"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onAddLocal(criterionCode);
                                        }}
                                    />
                                    <ChevronDown
                                        size={24}
                                        className={`transition-all duration-500 ease-out hover:scale-115 hover:text-primary-500 ${isCollapsed ? "text-gray-400 rotate-0" : "text-primary-500 rotate-180"}`}
                                    />
                                </div>
                            </div>

                            {/* Collapsible Grid */}
                            {!isCollapsed && (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                                    {items.map((item, index) => {
                                        const displayName = isAr ? item.name_ar : item.name;
                                        const displayDescription = isAr
                                            ? item.description_ar
                                            : item.description;

                                        return (
                                            <div
                                                key={`${item.code}-${displayName}-${item.maturity_level}-${displayDescription}`}
                                                className="animate-card"
                                                style={{ "--card-idx": index }}
                                            >
                                                <CapabilityCard
                                                    code={item.code}
                                                    name={displayName}
                                                    maturity_level={item.maturity_level}
                                                    description={displayDescription}
                                                    status={item.status}
                                                    number_of_indicators={0}
                                                    onEdit={() => onEdit(item)}
                                                    onToggleStatus={(nextStatus) =>
                                                        onUpdateStatus(item.code, nextStatus)
                                                    }
                                                    onDelete={() => onDelete(item.code)}
                                                />
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                }
            )}
        </div>
    );
}
