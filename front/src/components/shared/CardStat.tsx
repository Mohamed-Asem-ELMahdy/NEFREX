import {
    ChartLine,
    WeightIcon,
    SignalHigh,
    SignalMedium,
    SignalLow,
    LucideIcon,
    Clock,
} from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export type StatType = "indicators" | "importance" | "maturity" | "frequency";
export type StatConfigItem = {
    label: string;
    icon: LucideIcon | ((value: string | number) => LucideIcon);
    className?: string | ((value: string | number) => string);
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
                className: (value: string | number) => {
                    const val = String(value).toLocaleLowerCase();
                    if (val.includes(_("high").toLocaleLowerCase())) return "text-green-500";
                    if (val.includes(_("medium").toLocaleLowerCase())) return "text-yellow-500";
                    if (val.includes(_("low").toLocaleLowerCase())) return "text-red-500";
                    return "text-gray-500";
                },
            },
            frequency: {
                label: _("frequency"),
                icon: Clock,
                className: "text-brand-accent",
            },
        }),
        [_]
    );
    const Icon =
        typeof statConfig[type].icon === "function"
            ? (statConfig[type].icon(value) as LucideIcon)
            : (statConfig[type].icon as LucideIcon);
    const rawClassName = statConfig[type].className;
    const iconClassName =
        typeof rawClassName === "function" ? rawClassName(value) : rawClassName || "";
    return (
        <div className={`flex items-center gap-1 min-w-0 overflow-hidden ${className}`}>
            {Icon && <Icon size={16} className={`shrink-0 ${iconClassName}`} />}
            <span
                className={`text-[11px] flex items-center gap-1 whitespace-nowrap overflow-hidden text-ellipsis ${iconClassName}`}
            >
                {_(statConfig[type].label)}:
                <strong>{typeof value == "string" ? _(value) : value}</strong>
            </span>
        </div>
    );
}
