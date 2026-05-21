import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Search, X } from "lucide-react";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";

export interface ViewModeConfig<T extends string> {
    key: T;
    icon: React.ReactNode;
    label: string;
}

export interface ModuleHeaderProps<T extends string> {
    title: string;
    searchQuery: string;
    onSearchChange: (query: string) => void;
    searchPlaceholder?: string;

    viewModes?: ViewModeConfig<T>[];
    currentViewMode?: T;
    onViewModeChange?: (mode: T) => void;

    primaryActionLabel: string;
    primaryActionIcon?: React.ElementType;
    onPrimaryAction: () => void;

    searchResultsCount?: number;
}

export default function ModuleHeader<T extends string>({
    title,
    searchQuery,
    onSearchChange,
    searchPlaceholder,
    viewModes = [],
    currentViewMode,
    onViewModeChange,
    primaryActionLabel,
    primaryActionIcon: PrimaryActionIcon,
    onPrimaryAction,
    searchResultsCount,
}: ModuleHeaderProps<T>) {
    const { t: _ } = useTranslation();
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    return (
        <>
            <section className="flex items-center justify-between mb-6 gap-4 flex-wrap">
                <Text align="right" variant="title1" weight="bold">
                    {title}
                </Text>

                <div className="flex items-center gap-3">
                    {/* Search toggle */}
                    <div
                        className={`flex items-center transition-all duration-300 ease-out overflow-hidden ${
                            isSearchOpen ? "w-64" : "w-9"
                        }`}
                    >
                        {isSearchOpen ? (
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                    placeholder={
                                        searchPlaceholder ||
                                        _("search_by_name") ||
                                        "Search by name..."
                                    }
                                    className="w-full h-9 pl-9 pr-8 text-sm bg-white border border-brand-input-border rounded-full outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                                    autoFocus
                                />
                                <Search
                                    size={14}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <button
                                    onClick={() => {
                                        onSearchChange("");
                                        setIsSearchOpen(false);
                                    }}
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="w-9 h-9 flex items-center justify-center rounded-full border border-brand-input-border text-gray-500 hover:text-primary-600 hover:border-primary-500 hover:bg-primary-50 transition-all"
                                title={_("search_by_name") || "Search by name"}
                            >
                                <Search size={16} />
                            </button>
                        )}
                    </div>

                    {/* View mode toggle */}
                    {viewModes.length > 0 && currentViewMode && onViewModeChange && (
                        <div className="flex items-center bg-white rounded-full border border-brand-input-border p-0.5">
                            {viewModes.map((mode) => (
                                <button
                                    key={mode.key}
                                    onClick={() => onViewModeChange(mode.key)}
                                    className={`p-2 rounded-full transition-all duration-200 ${
                                        currentViewMode === mode.key
                                            ? "bg-primary-500 text-white shadow-sm"
                                            : "text-gray-400 hover:text-primary-600 hover:bg-primary-50"
                                    }`}
                                    title={_(mode.label)}
                                >
                                    {mode.icon}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Primary action */}
                    <Button
                        variant="primary"
                        icon_pos="left"
                        icon={PrimaryActionIcon}
                        size="m"
                        shape="circle"
                        className="transition-transform hover:shadow-lg hover:-translate-y-1"
                        onClick={onPrimaryAction}
                    >
                        {primaryActionLabel}
                    </Button>
                </div>
            </section>

            {/* Search active indicator */}
            {searchQuery && searchResultsCount !== undefined && (
                <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
                    <Search size={14} />
                    <span>
                        {_("searching_for") || "Searching for"}{" "}
                        <strong className="text-primary-600">"{searchQuery}"</strong>
                    </span>
                    <span className="text-[11px] bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full font-mono">
                        {searchResultsCount} {_("results") || "results"}
                    </span>
                </div>
            )}
        </>
    );
}
