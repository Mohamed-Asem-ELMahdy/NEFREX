import { OrgUnitResponse, OrgUnit } from "@/types/OrgUnit";
import Button from "@/components/ui/Button";
import { Plus } from "lucide-react";
import Text from "@/components/ui/Text";
import OrgUnitModal from "@/components/domain/OrgUnitModal";
import {
    useOrgUnits,
    useDeleteOrgUnit,
    useEditOrgUnit,
    useAddOrgUnit,
    useAddKpisToOrgUnit,
    useRemoveKpisFromOrgUnit,
    useAddUsersToOrgUnit,
    useRemoveUsersFromOrgUnit,
} from "@/hooks/useOrgUnits";
import { useModal } from "@/hooks/useModal";
import { orgUnitCommands } from "@/commands/orgUnitCommands";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import PageContent from "@/components/layouts/PageContent";
import OrgUnitGrid from "@/components/domain/OrgUnitGrid";

export default function OrganizationUnits() {
    const { t: _ } = useTranslation();
    const { orgUnits, isLoading, error } = useOrgUnits();
    const modal = useModal<OrgUnitResponse>();

    // Mutation hooks
    const deleteOrgUnit = useDeleteOrgUnit();
    const editOrgUnit = useEditOrgUnit();
    const addOrgUnit = useAddOrgUnit();
    const addKpisToOrgUnit = useAddKpisToOrgUnit();
    const removeKpisFromOrgUnit = useRemoveKpisFromOrgUnit();
    const addUsersToOrgUnit = useAddUsersToOrgUnit();
    const removeUsersFromOrgUnit = useRemoveUsersFromOrgUnit();

    // Command context
    const commands = useMemo(
        () =>
            orgUnitCommands({
                openEditModal: modal.openForEdit,
                deleteOrgUnit: deleteOrgUnit.mutateAsync,
                _,
            }),
        [modal.openForEdit, deleteOrgUnit.mutateAsync, _]
    );

    const handleSave = async (formData: Record<string, unknown>) => {
        try {
            // Separate kpis/users from the core org unit fields
            const { kpis: newKpiCodes = [], users: newUserIds = [], ...orgUnitData } = formData;
            const kpiCodes = newKpiCodes as string[];
            const userIds = newUserIds as string[];

            if (modal.editingItem) {
                const unitId = modal.editingItem.id;

                // 1. Update core fields (name, name_ar)
                await editOrgUnit.mutateAsync({
                    id: unitId,
                    data: orgUnitData as Partial<OrgUnit>,
                });

                // 2. Diff KPIs and call add/remove endpoints
                const oldKpiCodes = modal.editingItem.kpis?.map((k) => k.code) || [];
                const kpisToAdd = kpiCodes.filter((code) => !oldKpiCodes.includes(code));
                const kpisToRemove = oldKpiCodes.filter((code) => !kpiCodes.includes(code));

                if (kpisToAdd.length > 0) {
                    await addKpisToOrgUnit.mutateAsync({ id: unitId, kpiCodes: kpisToAdd });
                }
                if (kpisToRemove.length > 0) {
                    await removeKpisFromOrgUnit.mutateAsync({ id: unitId, kpiCodes: kpisToRemove });
                }

                // 3. Diff Users and call add/remove endpoints
                const oldUserIds = modal.editingItem.users?.map((u) => u.id) || [];
                const usersToAdd = userIds.filter((id) => !oldUserIds.includes(id));
                const usersToRemove = oldUserIds.filter((id) => !userIds.includes(id));

                if (usersToAdd.length > 0) {
                    await addUsersToOrgUnit.mutateAsync({ id: unitId, userIds: usersToAdd });
                }
                if (usersToRemove.length > 0) {
                    await removeUsersFromOrgUnit.mutateAsync({
                        id: unitId,
                        userIds: usersToRemove,
                    });
                }
            } else {
                // Create the org unit first, then add kpis/users using the returned ID
                const created = await addOrgUnit.mutateAsync(orgUnitData as OrgUnit);

                if (kpiCodes.length > 0 && created?.id) {
                    await addKpisToOrgUnit.mutateAsync({ id: created.id, kpiCodes });
                }
                if (userIds.length > 0 && created?.id) {
                    await addUsersToOrgUnit.mutateAsync({ id: created.id, userIds });
                }
            }
        } catch (error) {
            console.error(`Failed while saving: ${error}`);
            throw error;
        }
    };

    return (
        <>
            <PageContent isModalOpen={modal.isOpen}>
                <section className="flex items-center justify-between mb-6">
                    <Text align="right" variant="title1" weight="bold">
                        {_("org_units_title")}
                    </Text>

                    <Button
                        variant="primary"
                        icon_pos="left"
                        icon={Plus}
                        size="m"
                        shape="circle"
                        className="transition-transform hover:shadow-lg hover:-translate-y-1"
                        onClick={() => modal.openForCreate()}
                    >
                        {_("add_org_unit")}
                    </Button>
                </section>
                <section className="w-full">
                    <OrgUnitGrid
                        loading={isLoading}
                        error={error}
                        data={orgUnits}
                        commands={commands}
                    />
                </section>
            </PageContent>

            <OrgUnitModal
                initialData={modal.editingItem}
                isOpen={modal.isOpen}
                onClose={modal.close}
                onSave={handleSave}
            />
        </>
    );
}
