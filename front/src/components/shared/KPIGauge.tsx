import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useTranslation } from "react-i18next";

interface KPIGaugeProps {
    currentValue: number;
    previousValue?: number;
    targetValue: number;
    toleranceLow: number;
    toleranceHigh: number;
    size?: number;
}

export default function KPIGauge({
    currentValue,
    previousValue,
    targetValue,
    toleranceLow,
    toleranceHigh,
    size = 160,
}: KPIGaugeProps) {
    const { t: _ } = useTranslation();
    // --- Geometry ---
    const cx = size / 2;
    const cy = size / 2 + 10;
    const radius = size / 2 - 16;
    const strokeWidth = 14;
    const startAngle = Math.PI;

    // --- Value range ---
    const gaugeMax = Math.max(targetValue * 1.5, targetValue + toleranceHigh + toleranceLow + 10);
    const gaugeMin = 0;
    const range = gaugeMax - gaugeMin;

    // Zone boundaries as fractions of the arc (0 = left, 1 = right)
    const dangerEnd = Math.max(0, (targetValue - toleranceLow) / range);
    const warningEnd = Math.max(dangerEnd, targetValue / range);
    const goodEnd = 1;

    // Clamp current value to gauge range
    const clampedValue = Math.min(Math.max(currentValue, gaugeMin), gaugeMax);
    const valueFraction = (clampedValue - gaugeMin) / range;

    // --- SVG arc helpers ---
    const polarToCartesian = (angle: number) => ({
        x: cx + radius * Math.cos(angle),
        y: cy - radius * Math.sin(angle),
    });

    const createArc = (startFrac: number, endFrac: number) => {
        const a1 = startAngle - startFrac * Math.PI;
        const a2 = startAngle - endFrac * Math.PI;
        const start = polarToCartesian(a1);
        const end = polarToCartesian(a2);
        const largeArc = Math.abs(a1 - a2) > Math.PI ? 1 : 0;
        return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`;
    };

    // --- Needle ---
    const needleAngle = startAngle - valueFraction * Math.PI;
    const needleLength = radius - 6;
    const needleTip = {
        x: cx + needleLength * Math.cos(needleAngle),
        y: cy - needleLength * Math.sin(needleAngle),
    };

    // --- Trend ---
    const trend =
        previousValue === undefined
            ? 0
            : currentValue > previousValue
              ? 1
              : currentValue < previousValue
                ? -1
                : 0;

    const trendClasses =
        trend === 1 ? "text-green-600" : trend === -1 ? "text-red-600" : "text-gray-500";

    const TrendIcon = trend === 1 ? TrendingUp : trend === -1 ? TrendingDown : Minus;

    // Arc zone colors (semantic — same in both modes)
    const zoneColors = {
        red: "#ef4444",
        yellow: "#f59e0b",
        green: "#22c55e",
    };

    return (
        // text-slate-800 = #1e293b in light, auto-swapped in dark via CSS vars
        <div className="flex flex-col items-center w-full text-slate-800">
            <svg width={size} height={size / 2 + 30} viewBox={`0 0 ${size} ${size / 2 + 30}`}>
                {/* Background track — slate-100 = #f1f5f9 in light */}
                <path
                    d={createArc(0, 1)}
                    fill="none"
                    className="stroke-slate-100"
                    strokeWidth={strokeWidth + 4}
                    strokeLinecap="round"
                />

                {/* Red zone: 0 → dangerEnd */}
                <path
                    d={createArc(0, dangerEnd)}
                    fill="none"
                    stroke={zoneColors.red}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                />

                {/* Yellow zone: dangerEnd → warningEnd */}
                <path
                    d={createArc(dangerEnd, warningEnd)}
                    fill="none"
                    stroke={zoneColors.yellow}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                />

                {/* Green zone: warningEnd → end */}
                <path
                    d={createArc(warningEnd, goodEnd)}
                    fill="none"
                    stroke={zoneColors.green}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                />

                {/* Needle */}
                <line
                    x1={cx}
                    y1={cy}
                    x2={needleTip.x}
                    y2={needleTip.y}
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                />
                {/* Needle center dot */}
                <circle cx={cx} cy={cy} r={4} fill="currentColor" />

                {/* Value text */}
                <text
                    x={cx}
                    y={cy - 14}
                    textAnchor="middle"
                    className="font-bold"
                    fill="currentColor"
                    fontSize={size >= 160 ? 20 : 16}
                >
                    {currentValue % 1 === 0 ? currentValue : currentValue.toFixed(1)}
                </text>

                {/* Target label — slate-400 = #94a3b8 in light */}
                <text
                    x={cx}
                    y={cy + 16}
                    textAnchor="middle"
                    fill="currentColor"
                    opacity={0.5}
                    fontSize={10}
                >
                    Target: {targetValue}
                </text>
            </svg>

            {/* Trend indicator */}
            {trend !== 0 && (
                <div className={`flex items-center gap-1 -mt-1 ${trendClasses}`}>
                    <TrendIcon size={14} />
                    <span className="text-[11px] font-medium">
                        {trend === 1
                            ? `+${(currentValue - (previousValue ?? 0)).toFixed(1)}`
                            : trend === -1
                              ? `${(currentValue - (previousValue ?? 0)).toFixed(1)}`
                              : _("no_change")}
                    </span>
                </div>
            )}
        </div>
    );
}
