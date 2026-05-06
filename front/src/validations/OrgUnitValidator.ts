import { OrgUnit } from "@/types/OrgUnit";

export type Validator = (value: unknown, _?: (key: string) => string) => string | null;

export interface FieldConfig {
    label: string;
    validate: Validator;
}

export const orgUnitConfig: Record<keyof OrgUnit, FieldConfig> = {
    name: {
        label: "Name",
        validate: (value, _) => {
            return value ? null : _ ? _("org_unit_name_required") : "Name is required";
        },
    },
    name_ar: {
        label: "Name (Arabic)",
        validate: (value, _) => {
            return value ? null : _ ? _("org_unit_name_ar_required") : "Name (Arabic) is required";
        },
    },
};

export const validateOrgUnitForm = (data: OrgUnit, _?: (key: string) => string) => {
    const errors: Record<string, string> = {};
    let isValid: boolean = true;
    (Object.keys(orgUnitConfig) as Array<keyof typeof orgUnitConfig>).forEach((key) => {
        const rule = orgUnitConfig[key];
        if (rule.validate) {
            const error = rule.validate(data[key], _);
            if (error) {
                errors[key] = error;
                isValid = false;
            }
        }
    });
    return { isValid, errors };
};
