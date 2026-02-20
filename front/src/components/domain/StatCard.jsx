import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function StatCard({
    title,
    value,
    icon,
    trend,
    trendValue,
    colorClass,
    bgColor = "bg-white",
    borderColor = "border-brand-border",
    iconBgColor = "bg-slate-50",
    titleColor = "text-brand-text-muted",
    valueColor = "text-brand-text-main",
    upBgColor = "bg-green-50",
    upTextColor = "text-green-600",
    downBgColor = "bg-red-50",
    downTextColor = "text-red-600",
    neutralBgColor = "bg-slate-100",
    neutralTextColor = "text-slate-500",
}) {
    const trendColors = {
        up: `${upBgColor} ${upTextColor}`,
        down: `${downBgColor} ${downTextColor}`,
        neutral: `${neutralBgColor} ${neutralTextColor}`,
    };

    const Icon = icon;

    return (
        <div className={cn(`p-6 rounded-md border shadow-sm`, bgColor, borderColor)}>
            <div className="flex justify-between items-start mb-4">
                <div className={cn("p-2 rounded-full", iconBgColor, colorClass)}>
                    <Icon size={20} />
                </div>
                {trend && (
                    <div
                        className={cn(
                            "flex items-center text-xs font-bold px-2 py-1 rounded-md",
                            trendColors[trend]
                        )}
                    >
                        {trend === "up" && <ArrowUpRight size={14} className="me-1" />}
                        {trend === "down" && <ArrowDownRight size={14} className="me-1" />}
                        {trend === "neutral" && <Minus size={14} className="me-1" />}
                        <span>{trendValue}</span>
                    </div>
                )}
            </div>

            <div>
                <p className={cn("text-sm font-medium mb-1", titleColor)}>{title}</p>
                <h3 className={cn("text-2xl font-bold", valueColor)}>{value}</h3>
            </div>
        </div>
    );
}
