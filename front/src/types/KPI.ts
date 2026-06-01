import { Status } from "./enums";

export type KPI = {
    id: string;
    code: string;
    name: string;
    name_ar: string;
    description: string;
    description_ar: string;
    frequency: string;
    preferred_trend: boolean | string;
    measurement_unit_id: string;
    formula: string;
    formula_ar: string;
    status: Status;
    created_at: Date;
};

export type KPIResponse = Partial<KPI> & {
    target: {
        target_value: number;
        tolerance_low: number;
        tolerance_high: number;
    };
    measurement_unit_full_name: string;
    capability_codes: string[];
};

export type KPIRequest = Partial<KPI> & {
    target: {
        target_value: number;
        tolerance_low: number;
        tolerance_high: number;
    };
};

export type KPIValueResponse = {
    academic_term_id: string;
    academic_term: string;
    value: number;
};
