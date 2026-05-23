import { OrgUnit, OrgUnitResponse } from "@/types/OrgUnit";
import TextInput from "@/components/ui/TextInput";
import SelectInput from "@/components/ui/SelectInput";
import Button from "@/components/ui/Button";
import { orgUnitConfig, validateOrgUnitForm } from "@/validations/OrgUnitValidator";
import { useTranslation } from "react-i18next";
import { FormModal } from "../shared/FormModal";
import { useKPIs } from "@/hooks/useKPI";
import { useUsers } from "@/hooks/useAuth";
import { useMemo } from "react";
import { X } from "lucide-react";
import { localize } from "@/utils/localization";

/** Extended form type — includes kpis/users arrays for the multi-select UI */
type OrgUnitFormData = OrgUnit & {
    kpis?: string[];
    users?: string[];
};

interface OrgUnitModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: Partial<OrgUnitFormData>) => Promise<void>;
    initialData: OrgUnitResponse | null;
}

const defaultState: OrgUnitFormData = { name: "", name_ar: "", kpis: [], users: [] };

export default function OrgUnitModal({ isOpen, onClose, onSave, initialData }: OrgUnitModalProps) {
    const { t: _ } = useTranslation();
    const { kpis = [] } = useKPIs();
    const { users = [] } = useUsers();

    // Build dropdown options from available KPIs
    const kpiOptions = useMemo(() => {
        return kpis.map((kpi) => ({
            label: localize(kpi, "name") as string,
            value: kpi.code!,
        }));
    }, [kpis]);

    // Build dropdown options from available Users (exclude users already in another org unit)
    const userOptions = useMemo(() => {
        return users
            .filter((user) => !user.org_unit || user.org_unit === initialData?.id)
            .map((user) => ({
                label: user.username as string,
                value: user.id!,
            }));
    }, [users, initialData]);

    // Convert OrgUnitResponse → OrgUnitFormData for the form
    const formInitialData: OrgUnitFormData | null = initialData
        ? {
              name: initialData.name,
              name_ar: initialData.name_ar,
              kpis: initialData.kpis?.map((k) => k.code) || [],
              users: initialData.users?.map((u) => u.id) || [],
          }
        : null;

    return (
        <FormModal<OrgUnitFormData>
            isOpen={isOpen}
            onClose={onClose}
            onSave={onSave}
            initialData={formInitialData}
            defaultState={defaultState}
            title={initialData ? _("edit_org_unit") : _("add_org_unit")}
            renderForm={(formData, handleChange, errors) => {
                const selectedKpis: string[] = formData.kpis || [];
                const selectedUsers: string[] = formData.users || [];

                const handleAddKpi = (e: { target: { value: unknown } }) => {
                    const code = e.target.value as string;
                    if (code && !selectedKpis.includes(code)) {
                        handleChange({
                            target: { name: "kpis", value: [...selectedKpis, code] },
                        });
                    }
                };

                const handleRemoveKpi = (code: string) => {
                    handleChange({
                        target: { name: "kpis", value: selectedKpis.filter((c) => c !== code) },
                    });
                };

                const handleAddUser = (e: { target: { value: unknown } }) => {
                    const userId = e.target.value as string;
                    if (userId && !selectedUsers.includes(userId)) {
                        handleChange({
                            target: { name: "users", value: [...selectedUsers, userId] },
                        });
                    }
                };

                const handleRemoveUser = (userId: string) => {
                    handleChange({
                        target: {
                            name: "users",
                            value: selectedUsers.filter((id) => id !== userId),
                        },
                    });
                };

                // Options excluding already-selected KPIs
                const availableKpiOptions = kpiOptions.filter(
                    (opt) => !selectedKpis.includes(opt.value)
                );

                // Options excluding already-selected Users
                const availableUserOptions = userOptions.filter(
                    (opt) => !selectedUsers.includes(opt.value)
                );

                return (
                    <>
                        <div className="space-y-4">
                            <TextInput
                                title={_("org_unit_en_name")}
                                shape="circle"
                                className="px-4 py-2"
                                value={formData.name || ""}
                                name="name"
                                onChange={handleChange}
                                placeholder={"Quality Assurance Unit"}
                                onBlur={() => {}}
                                state={errors.name ? "error" : "default"}
                                message={errors.name}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextInput
                                title={_("org_unit_ar_name")}
                                shape="circle"
                                className="px-4 py-2"
                                value={formData.name_ar || ""}
                                name="name_ar"
                                onChange={handleChange}
                                placeholder={"وحدة ضمان الجودة"}
                                onBlur={() => {}}
                                state={errors.name_ar ? "error" : "default"}
                                message={errors.name_ar}
                            />
                        </div>
                        {/* KPIs Section */}
                        <div className="space-y-2">
                            <SelectInput
                                title={_("org_unit_kpis")}
                                shape="circle"
                                className="px-4 py-2"
                                searchText={_("search")}
                                selectText={_("choose")}
                                value=""
                                onChange={handleAddKpi}
                                options={availableKpiOptions}
                                onBlur={() => {}}
                                message=""
                            />
                            {selectedKpis.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {selectedKpis.map((code) => {
                                        const kpiLabel =
                                            kpiOptions.find((o) => o.value === code)?.label || code;
                                        return (
                                            <span
                                                key={code}
                                                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-medium transition-colors hover:bg-primary-200"
                                            >
                                                {kpiLabel}
                                                <Button
                                                    type="button"
                                                    mode="icon"
                                                    variant="tertiary2"
                                                    size="s"
                                                    icon={X}
                                                    onClick={() => handleRemoveKpi(code)}
                                                    className="hover:text-red-500 transition-colors"
                                                >
                                                    {null}
                                                </Button>
                                            </span>
                                        );
                                    })}
                                </div>
                            )}
                            {errors.kpis && (
                                <p className="text-red-500 text-xs mt-1">{errors.kpis}</p>
                            )}
                        </div>
                        {/* Users Section */}
                        <div className="space-y-2">
                            <SelectInput
                                title={_("org_unit_users")}
                                shape="circle"
                                className="px-4 py-2"
                                searchText={_("search")}
                                selectText={_("choose")}
                                value=""
                                onChange={handleAddUser}
                                options={availableUserOptions}
                                onBlur={() => {}}
                                message=""
                            />
                            {selectedUsers.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {selectedUsers.map((userId) => {
                                        const userLabel =
                                            userOptions.find((o) => o.value === userId)?.label ||
                                            userId;
                                        return (
                                            <span
                                                key={userId}
                                                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-medium transition-colors hover:bg-primary-200"
                                            >
                                                {userLabel}
                                                <Button
                                                    type="button"
                                                    mode="icon"
                                                    variant="tertiary2"
                                                    size="s"
                                                    icon={X}
                                                    onClick={() => handleRemoveUser(userId)}
                                                    className="hover:text-red-500 transition-colors"
                                                >
                                                    {null}
                                                </Button>
                                            </span>
                                        );
                                    })}
                                </div>
                            )}
                            {errors.users && (
                                <p className="text-red-500 text-xs mt-1">{errors.users}</p>
                            )}
                        </div>
                    </>
                );
            }}
            validateConfig={orgUnitConfig}
            validate={
                validateOrgUnitForm as (
                    data: Partial<OrgUnitFormData>,
                    _?: (key: string) => string
                ) => { isValid: boolean; errors: Record<string, string> }
            }
        />
    );
}
