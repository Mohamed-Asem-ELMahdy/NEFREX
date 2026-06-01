import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer,
    Cell,
} from "recharts";
import { KPIValueResponse } from "@/types/KPI";
import { KPI_ZONE_COLORS } from "@/components/shared/kpiChartColors";
import { BarChart2, Lock } from "lucide-react";

interface KPIHistoryChartProps {
    values: KPIValueResponse[];
    targetValue: number;
    toleranceLow: number;
    toleranceHigh: number;
    preferredTrend?: boolean;
    unitLabel?: string;
    isInactive?: boolean;
}

/**
 * Determines the semantic health color for a given value relative to target.
 *  - Green  : within tolerance zone (target ± toleranceHigh)
 *  - Yellow : between tolerance low and tolerance high
 *  - Red    : below tolerance low
 */
function getBarColor(value: number, target: number, tolLow: number, tolHigh: number): string {
    const lower = Math.max(0, target - tolLow);
    const upper = target + tolHigh;
    if (value >= lower && value <= upper) return KPI_ZONE_COLORS.good;
    if (value >= lower * 0.5) return KPI_ZONE_COLORS.warning;
    return KPI_ZONE_COLORS.danger;
}

// Custom recharts tooltip
const CustomTooltip = ({
    active,
    payload,
    label,
    unitLabel,
    targetValue,
}: {
    active?: boolean;
    payload?: { value: number }[];
    label?: string;
    unitLabel?: string;
    targetValue: number;
}) => {
    const { t: _ } = useTranslation();
    if (!active || !payload?.length) return null;
    const val = payload[0].value;
    const pct = targetValue > 0 ? ((val / targetValue) * 100).toFixed(1) : "–";
    return (
        <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-4 py-3 text-sm">
            <p className="font-semibold text-slate-700 mb-1">{label}</p>
            <p className="text-slate-500">
                {val.toFixed(2)}
                {unitLabel ? ` ${unitLabel}` : ""}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
                {pct}% {_("target").toLocaleLowerCase()}
            </p>
        </div>
    );
};

export default function KPIHistoryChart({
    values,
    targetValue,
    toleranceLow,
    toleranceHigh,
    unitLabel,
    isInactive,
}: KPIHistoryChartProps) {
    const { t: _ } = useTranslation();

    const chartData = useMemo(
        () =>
            values.map((v) => ({
                term: v.academic_term ?? v.academic_term_id,
                value: v.value,
                color: getBarColor(v.value, targetValue, toleranceLow, toleranceHigh),
            })),
        [values, targetValue, toleranceLow, toleranceHigh]
    );

    // Empty / inactive states
    if (isInactive) {
        return (
            <div className="flex flex-col items-center justify-center h-52 gap-3 text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <Lock size={28} className="opacity-40" />
                <p className="text-sm text-center">{_("no_history_inactive")}</p>
            </div>
        );
    }

    if (chartData.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-52 gap-3 text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <BarChart2 size={28} className="opacity-40" />
                <p className="text-sm">{_("no_history")}</p>
            </div>
        );
    }

    return (
        <ResponsiveContainer width="100%" height={260}>
            <BarChart
                data={chartData}
                margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
                barCategoryGap="30%"
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                    dataKey="term"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                />
                <YAxis
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                    width={40}
                />
                <Tooltip
                    content={<CustomTooltip unitLabel={unitLabel} targetValue={targetValue} />}
                    cursor={{ fill: "rgba(148,163,184,0.08)" }}
                />
                {/* Target reference line */}
                <ReferenceLine
                    y={targetValue}
                    stroke={KPI_ZONE_COLORS.warning}
                    strokeDasharray="5 3"
                    strokeWidth={1.5}
                    label={{
                        value: `${_("target")}: ${targetValue}`,
                        position: "insideTopRight",
                        fontSize: 10,
                        fill: KPI_ZONE_COLORS.warning,
                    }}
                />
                {/* Tolerance upper band */}
                {toleranceHigh > 0 && (
                    <ReferenceLine
                        y={targetValue + toleranceHigh}
                        stroke={KPI_ZONE_COLORS.good}
                        strokeDasharray="3 3"
                        strokeWidth={1}
                    />
                )}
                {/* Tolerance lower band */}
                {toleranceLow > 0 && (
                    <ReferenceLine
                        y={Math.max(0, targetValue - toleranceLow)}
                        stroke={KPI_ZONE_COLORS.danger}
                        strokeDasharray="3 3"
                        strokeWidth={1}
                    />
                )}
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48}>
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}
