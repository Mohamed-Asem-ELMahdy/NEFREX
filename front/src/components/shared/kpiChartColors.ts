/**
 * Semantic color palette shared by KPI chart components (KPIGauge, KPIHistoryChart).
 *
 */
export const KPI_ZONE_COLORS = {
    good: "#22c55e",
    warning: "#f59e0b",
    danger: "#ef4444",
} as const;

export type KpiZoneColor = (typeof KPI_ZONE_COLORS)[keyof typeof KPI_ZONE_COLORS];
