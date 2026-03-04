import { KPIRequest } from "@/types/KPI";
import { FieldConfig } from "./FieldConfig";
import { Target } from "@/types/Target";

export const KPIConfig: Record<
    keyof Omit<KPIRequest, "id" | "code" | "created_at" | "description" | "description_ar">,
    FieldConfig<unknown>
> = {
    name: {
        label: "Name",
        validate: (value, _) => {
            return value ? null : _ ? `${_("kpi_name")} ${_("is_required")}` : "Name is required";
        },
    },
    name_ar: {
        label: "Name (Arabic)",
        validate: (value, _) => {
            return value
                ? null
                : _
                  ? `${_("kpi_name_ar")} ${_("is_required")}`
                  : "Name (Arabic) is required";
        },
    },
    frequency: {
        label: "Frequency",
        validate: (value, _) => {
            return value
                ? null
                : _
                  ? `${_("kpi_frequency")} ${_("is_required")}`
                  : "Frequency is required";
        },
    },
    preferred_trend: {
        label: "Preferred Trend",
        validate: (value, _) => {
            return value
                ? null
                : _
                  ? `${_("kpi_preferred_trend")} ${_("is_required")}`
                  : "Preferred Trend is required";
        },
    },
    measurement_unit_id: {
        label: "Measurement Unit",
        validate: (value, _) => {
            return value
                ? null
                : _
                  ? `${_("kpi_measurement_unit_id")} ${_("is_required")}`
                  : "Measurement Unit is required";
        },
    },
    formula: {
        label: "Formula",
        validate: (value, _) => {
            return value
                ? null
                : _
                  ? `${_("kpi_formula")} ${_("is_required")}`
                  : "Formula is required";
        },
    },
    formula_ar: {
        label: "Formula (Arabic)",
        validate: (value, _) => {
            return value
                ? null
                : _
                  ? `${_("formula")} ${_("arabic")} ${_("is_required")}`
                  : "Formula (Arabic) is required";
        },
    },
    status: {
        label: "Status",
        validate: (value, _) => {
            return value
                ? null
                : _
                  ? `${_("kpi_status")} ${_("is_required")}`
                  : "Status is required";
        },
    },
    target: {
        label: "Target",
        validate: (value, _) => {
            const target = value as Target;
            try {
                return target.target_value != null &&
                    target.tolerance_low != null &&
                    target.tolerance_high != null &&
                    target.target_value >= 0
                    ? null
                    : _
                      ? `${_("target")} ${_("is_required")}`
                      : "Target fields is missing or invalid";
            } catch {
                return _ ? `${_("target")} ${_("is_required")}` : "Target fields is required";
            }
        },
    },
};
export const validateKPIForm = (data: Partial<KPIRequest>, _?: (key: string) => string) => {
    const errors: Record<string, string> = {};
    let isValid: boolean = true;
    (Object.keys(KPIConfig) as Array<keyof typeof KPIConfig>).forEach((key) => {
        const rule = KPIConfig[key];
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
