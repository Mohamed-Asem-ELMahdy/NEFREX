import { Measurement } from "@/types/Measurement";

export const sortMeasurements = (measurements: Measurement[], by: "name" | "status" | "type") => {
    return [...measurements].sort((a, b) => a[by].localeCompare(b[by]));
};

export const filterMeasurements = (
    measurements: Measurement[],
    by: "all" | "active" | "inactive"
) => {
    return by === "all" ? [...measurements] : [...measurements].filter((m) => m.status === by);
};
