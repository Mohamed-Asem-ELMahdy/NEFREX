import { Status } from "@/types/enums";
import { MeasurementResponse } from "@/types/Measurement";

export const sortMeasurements = (
    measurements: MeasurementResponse[],
    by: "name" | "status" | "type"
) => {
    return [...measurements].sort((a, b) => a[by].localeCompare(b[by]));
};

export const filterMeasurements = (measurements: MeasurementResponse[], by: "all" | Status) => {
    return by === "all" ? [...measurements] : [...measurements].filter((m) => m.status === by);
};
