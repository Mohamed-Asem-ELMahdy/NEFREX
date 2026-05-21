import { FieldConfig } from "@/validations/FieldConfig";
import { EvidenceFormData } from "@/types/Evidence";
export const EvidenceConfig: Partial<Record<keyof EvidenceFormData, FieldConfig<unknown>>> = {
    file: {
        label: "File",
        validate: (value, _) => {
            return value ? null : _!("file_is_required");
        },
    },
    display_name: {
        label: "Display Name",
        validate: (value, _) => {
            if (!value) {
                return _ ? `${_("display_name")} ${_("is_required")}` : "Display name is required";
            }

            const name = String(value).trim();

            if (name.length > 50) {
                return _!("display_name_max_length_restriction");
            }

            const validPattern = /^[a-zA-Z0-9\s\-_.\u0600-\u06FF]+$/;
            if (!validPattern.test(name)) {
                return _!("display_name_invalid_characters_restriction");
            }

            return null;
        },
    },
};

export const validateEvidenceForm = (
    data: Partial<EvidenceFormData>,
    _?: (key: string) => string,
    isEditing?: boolean
) => {
    const errors: Record<string, string> = {};
    let isValid = true;

    (Object.keys(EvidenceConfig) as Array<keyof typeof EvidenceConfig>).forEach((key) => {
        if (isEditing && key === "file") return;

        const rule = EvidenceConfig[key];
        if (rule?.validate) {
            const error = rule.validate(data[key], _);
            if (error) {
                errors[key] = error;
                isValid = false;
            }
        }
    });

    return { isValid, errors };
};
