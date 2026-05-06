/** Nested KPI summary returned inside an OrgUnit response */
export type KpiSummary = {
    code: string;
    name: string;
    name_ar: string;
};

/** Nested User summary returned inside an OrgUnit response */
export type UserSummary = {
    id: string;
    username: string;
    email: string;
    is_staff: boolean;
};

/** Fields the client sends when creating / updating an org unit */
export type OrgUnit = {
    name: string;
    name_ar: string;
};

/** Full org-unit object returned by the API */
export type OrgUnitResponse = {
    id: string;
    name: string;
    name_ar: string;
    kpis: KpiSummary[];
    users: UserSummary[];
    created_at: string;
    updated_at: string;
};
