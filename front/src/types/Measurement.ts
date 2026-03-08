import { Status } from "./enums";

export type Measurement = {
    id: string;
    name: string;
    name_ar: string;
    type: string;
    type_ar: string;
    status: Status;
};

export type MeasurementResponse = Measurement & {
    full_name: string;
};
