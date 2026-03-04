import { Status } from "./enums";

export type AcademicTerm = {
    id: string;
    name: string;
    name_ar: string;
    code?: string;
    start_date: string;
    end_date: string;
    status: Status;
};
