import { Measurement } from "@/types/Measurement";

export type Validator = (value: unknown) => string | null;

export interface FieldConfig {
    label: string;
    validate: Validator;
}

export const measurementConfig: Record<keyof Omit<Measurement, "id">, FieldConfig> = {
    name: {
        label: "Name",
        validate: (value) => {
            return value ? null : "Name is required";
        },
    },
    type: {
        label: "Type",
        validate: (value) => {
            return value ? null : "Type is required";
        },
    },
    status: {
        label: "Status",
        validate: (value) => {
            return value ? null : "Status is required";
        },
    },
};

export const validateMeasurementForm = (data: Partial<Measurement>) => {
    const errors: Record<string, string> = {};
    let isValid: boolean = true;
    (Object.keys(measurementConfig) as Array<keyof typeof measurementConfig>).forEach((key) => {
        const rule = measurementConfig[key];
        if (rule.validate) {
            const error = rule.validate(data[key]);
            if (error) {
                errors[key] = error;
                isValid = false;
            }
        }
    });
    return { isValid, errors };
};
