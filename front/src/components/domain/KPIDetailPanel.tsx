import { useTranslation } from "react-i18next";
import { TrendingUp, TrendingDown, Ruler, Clock, Target, FlaskConical } from "lucide-react";
import { KPIResponse } from "@/types/KPI";
import { localize } from "@/utils/localization";
import KPICapabilityManager from "./KPICapabilityManager";

// ─── InfoRow ──────────────────────────────────────────────────────────────────

interface InfoRowProps {
    icon: React.ReactNode;
    label: string;
    children: React.ReactNode;
}

function InfoRow({ icon, label, children }: InfoRowProps) {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
                <span className="shrink-0">{icon}</span>
                <span>{label}</span>
            </div>
            <div className="ps-6 text-sm font-medium text-slate-700">{children}</div>
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────

interface KPIDetailPanelProps {
    kpi: KPIResponse;
}

export default function KPIDetailPanel({ kpi }: KPIDetailPanelProps) {
    const { t: _ } = useTranslation();
    const formula = localize(kpi, "formula") as string;

    return (
        <div className="flex flex-col gap-6 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm h-full">
            {/* Measurement Unit */}
            {kpi.measurement_unit_full_name && (
                <InfoRow
                    icon={<Ruler size={14} className="text-brand-accent" />}
                    label={_("kpi_unit_label")}
                >
                    <span>{kpi.measurement_unit_full_name}</span>
                </InfoRow>
            )}

            {/* Frequency */}
            {kpi.frequency && (
                <InfoRow
                    icon={<Clock size={14} className="text-violet-500" />}
                    label={_("kpi_interval")}
                >
                    <span>{_(kpi.frequency.toLocaleLowerCase())}</span>
                </InfoRow>
            )}

            {/* Preferred Trend */}
            <InfoRow
                icon={
                    kpi.preferred_trend ? (
                        <TrendingUp size={14} className="text-emerald-500" />
                    ) : (
                        <TrendingDown size={14} className="text-rose-500" />
                    )
                }
                label={_("kpi_preferred_trend_label")}
            >
                <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        kpi.preferred_trend
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                    }`}
                >
                    {kpi.preferred_trend ? _("kpi_trend_up") : _("kpi_trend_down")}
                </span>
            </InfoRow>

            {/* Target & Tolerance */}
            {kpi.target && (
                <InfoRow
                    icon={<Target size={14} className="text-amber-500" />}
                    label={_("kpi_target_label")}
                >
                    <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">
                            {_("target")}: {kpi.target.target_value}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold">
                            ±{_("kpi_tolerance_low")}: {kpi.target.tolerance_low}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold">
                            ±{_("kpi_tolerance_high")}: {kpi.target.tolerance_high}
                        </span>
                    </div>
                </InfoRow>
            )}

            {/* Formula */}
            {formula && (
                <InfoRow
                    icon={<FlaskConical size={14} className="text-indigo-500" />}
                    label={_("kpi_formula_label")}
                >
                    <code className="block font-mono text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-600 whitespace-pre-wrap break-all">
                        {formula}
                    </code>
                </InfoRow>
            )}

            {/* Capabilities — delegated to KPICapabilityManager */}
            <KPICapabilityManager
                kpiCode={kpi.code!}
                capabilityCodes={kpi.capability_codes ?? []}
            />
        </div>
    );
}
