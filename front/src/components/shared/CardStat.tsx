import {
    ChartLine,
    WeightIcon,
    SignalHigh,
    SignalMedium,
    SignalLow,
    LucideIcon,
} from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export type StatType = "indicators" | "importance" | "maturity";
export type StatConfigItem = {
    label: string;
    icon: LucideIcon | ((value: string | number) => LucideIcon);
};

type CardStatProps = {
    type: StatType;
    value: string | number;
    className?: string;
};

/**
 * @description CardStat is a component that displays a statistic card
 * @param param0
 * @returns A React component that displays a statistic card
 * @example
 * <CardStat type="indicators" value={10} className="text-green-500" />
 */
export default function CardStat({ type, value, className = "" }: CardStatProps) {
    const { t: _ } = useTranslation();
    const statConfig = useMemo<Record<StatType, StatConfigItem>>(
        () => ({
            indicators: {
                icon: ChartLine as LucideIcon,
                label: _("indicators"),
            },
            importance: {
                icon: WeightIcon as LucideIcon,
                label: _("importance"),
            },
            maturity: {
                label: _("maturity"),
                icon: (value: string | number) => {
                    const val = String(value).toLocaleLowerCase();
                    if (val.includes(_("high").toLocaleLowerCase())) return SignalHigh;
                    if (val.includes(_("medium").toLocaleLowerCase())) return SignalMedium;
                    if (val.includes(_("low").toLocaleLowerCase())) return SignalLow;
                    return SignalLow;
                },
            },
        }),
        [_]
    );
    const Icon =
        typeof statConfig[type].icon === "function"
            ? (statConfig[type].icon(value) as LucideIcon)
            : (statConfig[type].icon as LucideIcon);
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            {Icon && <Icon size={16} />}
            <span className="text-[11px] text-gray-600 flex items-center gap-1 whitespace-nowrap">
                {statConfig[type].label} <strong className="text-gray-900">{value}</strong>
            </span>
        </div>
    );
}
