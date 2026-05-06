import { OrgUnit, OrgUnitResponse } from "@/types/OrgUnit";
import { IOrgUnitService } from "../interfaces/IOrgUnitService";
import { fetchClient } from "@/utils/fetchClient";
import { END_POINTS } from "@/../endpoints";

const API = END_POINTS.ORGANIZATION_UNITS;

export class OrgUnitApiClient implements IOrgUnitService {
    async getAll(): Promise<OrgUnitResponse[]> {
        return (await fetchClient(API.GET_ALL)) as OrgUnitResponse[];
    }

    async getById(id: string): Promise<OrgUnitResponse> {
        return (await fetchClient(`${API.MAIN}/${id}`)) as OrgUnitResponse;
    }

    async create(data: OrgUnit): Promise<OrgUnitResponse> {
        return (await fetchClient(API.CREATE, {
            method: "POST",
            body: JSON.stringify(data),
        })) as OrgUnitResponse;
    }

    async update(id: string, data: Partial<OrgUnit>): Promise<OrgUnitResponse> {
        return (await fetchClient(`${API.MAIN}/${id}`, {
            method: "PATCH",
            body: JSON.stringify(data),
        })) as OrgUnitResponse;
    }

    async delete(id: string): Promise<void> {
        await fetchClient(`${API.MAIN}/${id}`, {
            method: "DELETE",
        });
    }

    async addKpis(id: string, kpiCodes: string[]): Promise<void> {
        await fetchClient(`${API.MAIN}/${id}/kpis/add`, {
            method: "POST",
            body: JSON.stringify({ kpi_code: kpiCodes }),
        });
    }

    async removeKpis(id: string, kpiCodes: string[]): Promise<void> {
        await fetchClient(`${API.MAIN}/${id}/kpis/remove`, {
            method: "PATCH",
            body: JSON.stringify({ kpi_code: kpiCodes }),
        });
    }

    async addUsers(id: string, userIds: string[]): Promise<void> {
        await fetchClient(`${API.MAIN}/${id}/users/add`, {
            method: "POST",
            body: JSON.stringify({ user_id: userIds }),
        });
    }

    async removeUsers(id: string, userIds: string[]): Promise<void> {
        await fetchClient(`${API.MAIN}/${id}/users/remove`, {
            method: "PATCH",
            body: JSON.stringify({ user_id: userIds }),
        });
    }
}
