import { Measurement } from "@/types/Measurement";

export type Validator = (value: unknown, _?: (key: string) => string) => string | null;

export interface FieldConfig {
    label: string;
    validate: Validator;
}

export const measurementConfig: Record<keyof Omit<Measurement, "id">, FieldConfig> = {
    name: {
        label: "Name",
        validate: (value, _) => {
            console.log(_);
            return value ? null : _ ? _("measurement_name_required") : "Name is required";
        },
    },
    name_ar: {
        label: "Name (Arabic)",
        validate: (value, _) => {
            return value
                ? null
                : _
                  ? _("measurement_name_ar_required")
                  : "Name (Arabic) is required";
        },
    },
    type: {
        label: "Type",
        validate: (value, _) => {
            return value ? null : _ ? _("measurement_type_required") : "Type is required";
        },
    },
    type_ar: {
        label: "Type (Arabic)",
        validate: (value, _) => {
            return value
                ? null
                : _
                  ? _("measurement_type_ar_required")
                  : "Type (Arabic) is required";
        },
    },
    status: {
        label: "Status",
        validate: (value, _) => {
            return value ? null : _ ? _("measurement_status_required") : "Status is required";
        },
    },
};

export const validateMeasurementForm = (
    data: Partial<Measurement>,
    _?: (key: string) => string
) => {
    const errors: Record<string, string> = {};
    let isValid: boolean = true;
    (Object.keys(measurementConfig) as Array<keyof typeof measurementConfig>).forEach((key) => {
        const rule = measurementConfig[key];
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
