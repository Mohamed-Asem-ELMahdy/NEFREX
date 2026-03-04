import { KPIResponse, KPIRequest, KPIValueResponse } from "@/types/KPI";
import { IKPIService } from "../interfaces/IKPIService";
import { fetchClient } from "@/utils/fetchClient";
import { END_POINTS } from "@/../endpoints";
import { AcademicTerm } from "@/types/AcademicTerm";
import { Status } from "@/types/enums";

const API_ENDPOINT = END_POINTS.KPIS;

export class KPIApiClient implements IKPIService {
    private client = fetchClient;

    async getAll(): Promise<KPIResponse[]> {
        return await this.client(API_ENDPOINT.GET_ALL);
    }
    async getByCode(code: string): Promise<KPIResponse> {
        return await this.client(API_ENDPOINT.GET_BY_CODE.replace("{code}", code));
    }
    async getById(id: string): Promise<KPIResponse> {
        return await this.client(API_ENDPOINT.GET_BY_ID.replace("{id}", id));
    }
    async create(data: Partial<KPIRequest>): Promise<KPIResponse> {
        return await this.client(API_ENDPOINT.CREATE, {
            method: "POST",
            body: JSON.stringify(data),
        });
    }
    async update(code: string, data: Partial<KPIRequest>): Promise<KPIResponse> {
        return await this.client(API_ENDPOINT.UPDATE.replace("{code}", code) + "/", {
            method: "PATCH",
            body: JSON.stringify(data),
        });
    }
    async delete(code: string): Promise<void> {
        return await this.client(API_ENDPOINT.DELETE.replace("{code}", code) + "/", {
            method: "DELETE",
        });
    }

    async getKpiValue(code: string): Promise<KPIValueResponse[]> {
        // this logic is incorrect, for now i will use it until backend implement it
        // TODO: implement the correct logic

        // INCORRECT
        const getAllAcademicTerms = () => {
            return this.client(END_POINTS.ACADEMIC_TERMS.GET_ALL);
        };
        const academicTerms = await getAllAcademicTerms();
        const academicTerm = academicTerms.filter(
            (term: AcademicTerm) => term.status === Status.ACTIVE
        );
        // sort them to by start date to get the newest kpi value
        academicTerm.sort((a: AcademicTerm, b: AcademicTerm) => {
            return new Date(a.start_date).getTime() - new Date(b.start_date).getTime();
        });

        for (const term of academicTerm) {
            try {
                const kpiValue = await this.client(
                    API_ENDPOINT.CALCULATE.replace("{code}", code) + `?academic-term-id=${term.id}`,
                    {
                        method: "GET",
                    }
                );
                return [kpiValue];
            } catch (error) {
                console.error(error);
            }
        }
        throw new Error("No kpi value found for term");
    }
}
