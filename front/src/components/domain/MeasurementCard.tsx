import { MeasurementResponse } from "@/types/Measurement";
import { MeasurementCommandsMap } from "@/commands/measurementCommands";
import { Command } from "@/commands/command";
import BaseCard, { MenuItem } from "../shared/BaseCard";
import { Pencil, Power, PowerOff, Trash } from "lucide-react";
import { Status, StatusTranslationKey } from "@/types/enums";
import { localize } from "@/utils/localization";
import { useTranslation } from "react-i18next";

export default function MeasurementCard({
    measurement,
    commands,
}: {
    measurement: MeasurementResponse;
    commands: MeasurementCommandsMap;
}) {
    const { t: _ } = useTranslation();

    const handleCommand = (cmd: Command<MeasurementResponse>) => {
        if (cmd.requiresConfirmation) {
            const message = cmd.confirmMessage?.(measurement) ?? "Are you sure?";
            if (window.confirm(message)) {
                cmd.execute(measurement);
            }
        } else {
            cmd.execute(measurement);
        }
    };

    const menuItem: MenuItem[] = [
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
        return menuItem.filter((item) => !item.status?.includes(measurement.status));
    };
    return (
        <BaseCard
            title={localize(measurement, "name").toLocaleUpperCase()}
            badgeText={_(StatusTranslationKey[measurement.status])}
            status={measurement.status}
            description={localize(measurement, "type").toLocaleUpperCase()}
            menuItems={getValidMenuItems()}
            className="h-full"
        />
    );
}
