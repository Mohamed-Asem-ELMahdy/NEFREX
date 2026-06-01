/**
 * Centralized frontend route constants.
 *
 * Mirrors `endpoints.ts` (API routes) but for client-side navigation.
 * Always import from here instead of hardcoding path strings.
 */
export const ROUTES = {
    // KPIs
    KPIS: "/kpis",
    KPI_VIEW: (code: string) => `/kpis/${code}`,

    // Criteria
    CAPABILITY_HIGHLIGHT: (code: string) => `/capabilities?highlight=${code}`,
} as const;
