import { useState, useRef, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Link2, Plus, X, Loader2, Search } from "lucide-react";
import { useAddKPICapabilities, useRemoveKPICapabilities } from "@/hooks/useKPI";
import { useCapabilities } from "@/hooks/useCapabilities";
import { useQueryClient } from "@tanstack/react-query";
import { localize } from "@/utils/localization";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/routes";

// ─── Capability Badge ─────────────────────────────────────────────────────────

interface CapabilityBadgeProps {
    code: string;
    isRemoving: boolean;
    onRemove: (code: string) => void;
    onNavigate: (code: string) => void;
}

function CapabilityBadge({ code, isRemoving, onRemove, onNavigate }: CapabilityBadgeProps) {
    return (
        <span className="inline-flex items-center gap-1 ps-2.5 pe-1 py-0.5 rounded-full bg-pink-50 text-pink-700 text-xs font-mono font-semibold border border-pink-100">
            <button onClick={() => onNavigate(code)} className="hover:underline focus:outline-none">
                {code}
            </button>
            <button
                onClick={() => onRemove(code)}
                disabled={isRemoving}
                className="ms-0.5 rounded-full p-0.5 hover:bg-pink-200 transition-colors disabled:opacity-40"
                title="Remove"
            >
                {isRemoving ? <Loader2 size={10} className="animate-spin" /> : <X size={10} />}
            </button>
        </span>
    );
}

// ─── Searchable Combobox ──────────────────────────────────────────────────────

type CapabilityOption = { code: string; name: string; name_ar: string };

interface CapabilityComboboxProps {
    existingCodes: string[];
    onAdd: (code: string) => void;
    isAdding: boolean;
}

function CapabilityCombobox({ existingCodes, onAdd, isAdding }: CapabilityComboboxProps) {
    const { t: _ } = useTranslation();
    const { data: allCapabilities = [], isLoading } = useCapabilities();

    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState<CapabilityOption | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    // Filtered & sorted options: exclude already-linked, match query on code or name
    const options = useMemo(() => {
        const q = query.toLowerCase();
        return (allCapabilities as CapabilityOption[])
            .filter((c) => !existingCodes.includes(c.code))
            .filter((c) => {
                if (!q) return true;
                const name = (localize(c, "name") as string).toLocaleLowerCase();
                return (
                    c.code.toLocaleLowerCase().includes(q) || name.toLocaleLowerCase().includes(q)
                );
            });
    }, [allCapabilities, existingCodes, query]);

    const handleSelect = (option: CapabilityOption) => {
        setSelected(option);
        setQuery(`${option.code} — ${localize(option, "name") as string}`);
        setIsOpen(false);
    };

    const handleAdd = () => {
        if (!selected) return;
        onAdd(selected.code);
        setSelected(null);
        setQuery("");
        inputRef.current?.focus();
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
        setSelected(null); // clear selection when typing again
        setIsOpen(true);
    };

    return (
        <div ref={containerRef} className="flex items-center gap-2 mt-2">
            {/* Combobox input + dropdown */}
            <div className="relative flex-1">
                <div className="relative">
                    <Search
                        size={12}
                        className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={handleInputChange}
                        onFocus={() => setIsOpen(true)}
                        placeholder={isLoading ? "..." : _("search_capabilities")}
                        disabled={isLoading || isAdding}
                        className="w-full text-xs ps-7 pe-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 placeholder:text-slate-400 transition-colors disabled:opacity-60"
                    />
                </div>

                {/* Dropdown list */}
                {isOpen && options.length > 0 && (
                    <ul className="absolute z-50 mt-1 w-full max-h-48 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg py-1 text-xs">
                        {options.map((option) => (
                            <li key={option.code}>
                                <button
                                    type="button"
                                    onMouseDown={(e) => e.preventDefault()} // prevent blur before click
                                    onClick={() => handleSelect(option)}
                                    className="w-full text-start px-3 py-2 hover:bg-pink-50 hover:text-pink-700 transition-colors font-mono"
                                >
                                    <span className="font-semibold">{option.code}</span>
                                    <span className="text-slate-400 font-sans ms-1.5">
                                        — {localize(option, "name") as string}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}

                {/* No results */}
                {isOpen && !isLoading && query && options.length === 0 && (
                    <div className="absolute z-50 mt-1 w-full rounded-xl border border-slate-200 bg-white shadow-lg px-3 py-2 text-xs text-slate-400">
                        {_("no_results")}
                    </div>
                )}
            </div>

            {/* Add button */}
            <button
                onClick={handleAdd}
                disabled={!selected || isAdding}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-pink-500 text-white text-xs font-semibold hover:bg-pink-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            >
                {isAdding ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />}
                {_("add_capability")}
            </button>
        </div>
    );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

interface KPICapabilityManagerProps {
    kpiCode: string;
    capabilityCodes: string[];
}

export default function KPICapabilityManager({
    kpiCode,
    capabilityCodes,
}: KPICapabilityManagerProps) {
    const { t: _ } = useTranslation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [removingCode, setRemovingCode] = useState<string | null>(null);

    const addMutation = useAddKPICapabilities();
    const removeMutation = useRemoveKPICapabilities();

    const invalidate = () => {
        queryClient.invalidateQueries({ queryKey: ["kpi", kpiCode] });
        queryClient.invalidateQueries({ queryKey: ["kpis"] });
    };

    const handleAdd = (code: string) => {
        addMutation.mutate({ code: kpiCode, capability_codes: [code] }, { onSuccess: invalidate });
    };

    const handleRemove = (capCode: string) => {
        const confirmed = window.confirm(_("confirm_unlink_capability", { code: capCode }));
        if (!confirmed) return;
        setRemovingCode(capCode);
        removeMutation.mutate(
            { code: kpiCode, capability_codes: [capCode] },
            { onSuccess: invalidate, onSettled: () => setRemovingCode(null) }
        );
    };

    return (
        <div className="flex flex-col gap-1.5">
            {/* Section label */}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
                <Link2 size={14} className="text-pink-500 shrink-0" />
                <span>{_("kpi_capabilities_label")}</span>
            </div>

            <div className="ps-6 flex flex-col gap-2">
                {/* Existing badges */}
                {capabilityCodes.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {capabilityCodes.map((code) => (
                            <CapabilityBadge
                                key={code}
                                code={code}
                                isRemoving={removingCode === code}
                                onRemove={handleRemove}
                                onNavigate={(c) => navigate(ROUTES.CAPABILITY_HIGHLIGHT(c))}
                            />
                        ))}
                    </div>
                ) : (
                    <span className="text-xs text-slate-400 italic">
                        {_("no_capabilities_linked")}
                    </span>
                )}

                {/* Searchable combobox */}
                <CapabilityCombobox
                    existingCodes={capabilityCodes}
                    onAdd={handleAdd}
                    isAdding={addMutation.isPending}
                />
            </div>
        </div>
    );
}
