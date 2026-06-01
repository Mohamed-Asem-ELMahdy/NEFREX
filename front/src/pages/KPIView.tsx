import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronLeft, CalendarDays, Loader2 } from "lucide-react";
import { useKPIDetail } from "@/hooks/useKPI";
import { useAcademicTerms } from "@/hooks/useAcademicTerms";
import PageContent from "@/components/layouts/PageContent";
import KPIGauge from "@/components/shared/KPIGauge";
import KPIDetailPanel from "@/components/domain/KPIDetailPanel";
import KPIHistoryChart from "@/components/domain/KPIHistoryChart";
import { statusConfig, statusBadgeClasses } from "@/components/shared/StatusConfig";
import { localize } from "@/utils/localization";
import { Status, StatusTranslationKey } from "@/types/enums";
import { KPIValueResponse } from "@/types/KPI";
import { AcademicTerm } from "@/types/AcademicTerm";
import LoadingView from "@/components/ui/LoadingView";
import ErrorView from "@/components/ui/ErrorView";

interface TermSelectorProps {
    terms: AcademicTerm[];
    selectedId: string | null;
    onChange: (id: string | null) => void;
}

function TermSelector({ terms, selectedId, onChange }: TermSelectorProps) {
    const { t: _ } = useTranslation();

    if (terms.length === 0) return null;

    return (
        <div className="flex items-center gap-2">
            <CalendarDays size={15} className="text-slate-400 shrink-0" />
            <select
                value={selectedId ?? ""}
                onChange={(e) => onChange(e.target.value || null)}
                className="text-sm bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-accent/30 cursor-pointer hover:border-slate-300 transition-colors"
            >
                <option value="">{_("all_terms")}</option>
                {terms.map((t) => (
                    <option key={t.id} value={t.id}>
                        {localize(t, "name") as string}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default function KPIView() {
    const { code } = useParams<{ code: string }>();
    const navigate = useNavigate();
    const { t: _ } = useTranslation();

    const { kpi, values, isLoading, isValuesLoading, isActive, error } = useKPIDetail(code!);
    const { data: academicTerms = [] } = useAcademicTerms();

    // Term filter state — null means "all terms"
    const [selectedTermId, setSelectedTermId] = useState<string | null>(null);

    // Filter values by selected term
    const filteredValues = useMemo<KPIValueResponse[]>(() => {
        if (!selectedTermId) return values;
        return values.filter((v) => v.academic_term_id === selectedTermId);
    }, [values, selectedTermId]);

    // Extract gauge values from filtered list
    const latestEntry =
        filteredValues.length > 0 ? filteredValues[filteredValues.length - 1] : null;
    const previousEntry =
        filteredValues.length > 1 ? filteredValues[filteredValues.length - 2] : null;
    const currentValue = latestEntry?.value;
    const previousValue = previousEntry?.value;

    // ── Loading / Error guards ────────────────────────────────────────────────
    if (isLoading) return <LoadingView className="min-h-[60vh]" />;

    if (error || !kpi) {
        return <ErrorView message={_("kpi_not_found")} className="min-h-[60vh] mx-4 my-8" />;
    }

    const localizedName = localize(kpi, "name") as string;
    const localizedDescription = localize(kpi, "description") as string;
    const statusKey = StatusTranslationKey[kpi.status as Status];
    const createdAt = kpi.created_at
        ? new Date(kpi.created_at.toString()).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
          })
        : null;

    return (
        <PageContent>
            {/* ── Back Navigation ─────────────────────────────────────────── */}
            <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-brand-accent transition-colors group mb-2"
            >
                <ChevronLeft
                    size={16}
                    className="group-hover:-translate-x-0.5 transition-transform"
                />
                {_("back_to_kpis")}
            </button>

            {/* ── Page Header ──────────────────────────────────────────────── */}
            <header className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col gap-4">
                {/* Top row: code badge + status */}
                <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-mono text-xs uppercase tracking-widest text-slate-400 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                        {kpi.code}
                    </span>
                    <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${statusBadgeClasses[kpi.status as Status]}`}
                    >
                        {statusConfig[kpi.status as Status]}
                        {_(statusKey)}
                    </span>
                    {createdAt && (
                        <span className="text-xs text-slate-400 ms-auto">
                            {_("kpi_created_at")}: {createdAt}
                        </span>
                    )}
                </div>

                {/* Title */}
                <h1 className="text-2xl font-bold text-slate-800">{localizedName}</h1>

                {/* Description */}
                {localizedDescription && (
                    <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">
                        {localizedDescription}
                    </p>
                )}
            </header>

            {/* ── Main Content: Gauge + Detail Panel ──────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6">
                {/* Gauge Card */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col min-w-[260px]">
                    <h2 className="text-xs font-semibold tracking-widest text-slate-400 mb-4">
                        {_("kpi_details").toLocaleUpperCase()}
                    </h2>
                    <div className="flex-1 flex items-center justify-center">
                        {isActive ? (
                            isValuesLoading ? (
                                <div className="flex items-center justify-center py-10">
                                    <Loader2 size={28} className="animate-spin text-slate-300" />
                                </div>
                            ) : currentValue !== undefined ? (
                                <KPIGauge
                                    currentValue={currentValue}
                                    previousValue={previousValue}
                                    targetValue={kpi.target?.target_value ?? 0}
                                    toleranceLow={kpi.target?.tolerance_low ?? 0}
                                    toleranceHigh={kpi.target?.tolerance_high ?? 0}
                                    size={220}
                                />
                            ) : (
                                <div className="flex flex-col items-center gap-2 py-8 text-slate-400 text-sm">
                                    <span>{_("no_history")}</span>
                                </div>
                            )
                        ) : (
                            <div className="flex flex-col items-center gap-2 py-8 text-slate-400 text-sm text-center px-4">
                                <span>{_("no_history_inactive")}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Detail Panel */}
                <KPIDetailPanel kpi={kpi} />
            </div>

            {/* ── Performance History Chart ─────────────────────────────────── */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                {/* Section header with term filter */}
                <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                        {_("kpi_performance_history")}
                    </h2>
                    {isActive && (
                        <TermSelector
                            terms={academicTerms as AcademicTerm[]}
                            selectedId={selectedTermId}
                            onChange={setSelectedTermId}
                        />
                    )}
                </div>

                <KPIHistoryChart
                    values={filteredValues}
                    targetValue={kpi.target?.target_value ?? 0}
                    toleranceLow={kpi.target?.tolerance_low ?? 0}
                    toleranceHigh={kpi.target?.tolerance_high ?? 0}
                    preferredTrend={!!kpi.preferred_trend}
                    unitLabel={kpi.measurement_unit_full_name}
                    isInactive={!isActive}
                />
            </section>
        </PageContent>
    );
}
