import { OrgUnitResponse } from "@/types/OrgUnit";
import { OrgUnitCommandsMap } from "@/commands/orgUnitCommands";
import { Command } from "@/commands/command";
import BaseCard from "../shared/BaseCard";
import { MenuItem } from "../shared/BaseCard";
import { Pencil, Trash } from "lucide-react";
import { localize } from "@/utils/localization";
import { useTranslation } from "react-i18next";

export default function OrgUnitCard({
    orgUnit,
    commands,
}: {
    orgUnit: OrgUnitResponse;
    commands: OrgUnitCommandsMap;
}) {
    const { t: _ } = useTranslation();

    const handleCommand = (cmd: Command<OrgUnitResponse>) => {
        if (cmd.requiresConfirmation) {
            const message = cmd.confirmMessage?.(orgUnit) ?? "Are you sure?";
            if (window.confirm(message)) {
                cmd.execute(orgUnit);
            }
        } else {
            cmd.execute(orgUnit);
        }
    };

    const menuItems: MenuItem[] = [
        {
            label: _("edit"),
            icon: <Pencil size={14} className="text-blue-500" />,
            onClick: () => handleCommand(commands.edit),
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

    const kpiCount = orgUnit.kpis?.length ?? 0;
    const userCount = orgUnit.users?.length ?? 0;

    return (
        <BaseCard
            title={localize(orgUnit, "name") as string}
            description={`${kpiCount} ${_("kpis")} · ${userCount} ${_("users")}`}
            menuItems={menuItems}
            className="h-full"
        />
    );
}
