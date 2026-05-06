import { OrgUnitResponse } from "@/types/OrgUnit";
import { Command } from "./command";
import { localize } from "@/utils/localization";

type OrgUnitCommandContext = {
    openEditModal: (orgUnit: OrgUnitResponse) => void;
    deleteOrgUnit: (id: string) => Promise<void>;
    _: (key: string) => string;
};

export const orgUnitCommands = (context: OrgUnitCommandContext) => {
    return {
        edit: {
            execute: context.openEditModal,
        } as Command<OrgUnitResponse>,
        delete: {
            execute: async (orgUnit: OrgUnitResponse) => {
                await context.deleteOrgUnit(orgUnit.id);
            },
            requiresConfirmation: true,
            confirmMessage: (orgUnit: OrgUnitResponse) =>
                `${context._("confirm_delete")} ${localize(orgUnit, "name")} ${context._("qmark")}`,
        } as Command<OrgUnitResponse>,
    };
};

export type OrgUnitCommandsMap = ReturnType<typeof orgUnitCommands>;
