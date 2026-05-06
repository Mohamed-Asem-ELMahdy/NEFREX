import { useTranslation } from "react-i18next";
import { KPIResponse } from "@/types/KPI";
import BaseCard, { MenuItem } from "@/components/shared/BaseCard";
import { Eye, Pencil, Power, PowerOff, Trash, Loader2 } from "lucide-react";
import { Status } from "@/types/enums";
import { KPICommandsMap } from "@/commands/kpiCommands";
import { Command } from "@/commands/command";
import { useKPIValue } from "@/hooks/useKPI";
import KPIGauge from "@/components/shared/KPIGauge";
import CardStat from "../shared/CardStat";
import { localize } from "@/utils/localization";
export default function KPICard({ kpi, commands }: { kpi: KPIResponse; commands: KPICommandsMap }) {
    const { t: _ } = useTranslation();

    const handleCommand = (cmd: Command<KPIResponse>) => {
        if (cmd.requiresConfirmation) {
            const message = cmd.confirmMessage?.(kpi) ?? "Are you sure?";
            if (window.confirm(message)) {
                cmd.execute(kpi);
            }
        } else {
            cmd.execute(kpi);
        }
    };

    const menuItem: MenuItem[] = [
        {
            label: _("view"),
            icon: <Eye size={14} className="text-gray-500" />,
            onClick: () => handleCommand(commands.view),
        },
        {
            label: _("edit"),
            icon: <Pencil size={14} className="text-blue-500" />,
            onClick: () => handleCommand(commands.edit),
        },
        {
            label: _("activate"),
            icon: <Power size={14} className="text-green-500" />,
            status: [Status.ACTIVE, Status.PENDING],
            onClick: () => handleCommand(commands.activate),
        },
        {
            label: _("deactivate"),
            icon: <PowerOff size={14} className="text-red-500" />,
            status: [Status.INACTIVE, Status.PENDING],
            onClick: () => handleCommand(commands.deactivate),
        },
        {
            label: _("delete"),
            icon: <Trash size={14} className="text-red-500" />,
            className:
                "w-full flex items-center gap-2 px-4 py-2.5 text-xs text-red-500 hover:bg-red-200/50 transition-colors",
            dividerLine: true,
            onClick: () => handleCommand(commands.delete),
        },
    ];

    const getValidMenuItems = () => {
        return menuItem.filter((item) => {
            return !item.status?.includes(kpi.status as Status);
        }) as MenuItem[];
    };

    const { kpiValue, isLoading, isError } = useKPIValue(kpi.code!, kpi.status === Status.ACTIVE);
    if (!kpiValue) {
        return (
            <BaseCard
                title={localize(kpi, "name") as string}
                description={localize(kpi, "description") as string}
                badgeText={kpi.code}
                status={kpi.status}
                menuItems={getValidMenuItems()}
                className="h-full"
            />
        );
    }
    // Extract latest and previous values from the kpiValue array
    const latestEntry = kpiValue.length > 0 ? kpiValue[kpiValue.length - 1] : null;
    const previousEntry = kpiValue.length > 1 ? kpiValue[kpiValue.length - 2] : null;
    // Each entry has value: number[] — take the last element as the scalar value
    const currentValue = latestEntry?.value ?? undefined;
    const previousValue = previousEntry?.value ?? undefined;

    const renderGauge = () => {
        if (isLoading) {
            return (
                <div className="flex items-center justify-center py-4">
                    <Loader2 size={24} className="animate-spin text-gray-400" />
                </div>
            );
        }
        if (isError || currentValue === undefined) {
            return null; // fallback to description
        }
        return (
            <KPIGauge
                currentValue={currentValue}
                previousValue={previousValue}
                targetValue={kpi.target.target_value}
                toleranceLow={kpi.target.tolerance_low}
                toleranceHigh={kpi.target.tolerance_high}
                size={150}
            />
        );
    };
    const getMaturity = (): string => {
        if (!currentValue) return _("low");
        const execution = currentValue / kpi.target.target_value;
        if (execution <= 0.33) return _("low");
        if (execution <= 0.66) return _("medium");
        return _("high");
    };
    const footer = (
        <>
            <div className="grid grid-cols-2 gap-y-3 gap-x-3">
                {kpi.frequency && <CardStat type="frequency" value={kpi.frequency} />}
                <CardStat type="maturity" value={getMaturity()} />
            </div>
        </>
    );
    return (
        <BaseCard
            title={localize(kpi, "name") as string}
            badgeText={kpi.code}
            status={kpi.status}
            description={
                !isLoading && (isError || currentValue === undefined)
                    ? (localize(kpi, "description") as string)
                    : undefined
            }
            footer={footer}
            menuItems={getValidMenuItems()}
            className="h-full"
        >
            {renderGauge()}
        </BaseCard>
    );
}
