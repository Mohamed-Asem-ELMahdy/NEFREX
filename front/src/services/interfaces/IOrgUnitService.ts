import { OrgUnit, OrgUnitResponse } from "@/types/OrgUnit";

export interface IOrgUnitService {
    getAll(): Promise<OrgUnitResponse[]>;
    getById(id: string): Promise<OrgUnitResponse>;
    create(data: OrgUnit): Promise<OrgUnitResponse>;
    update(id: string, data: Partial<OrgUnit>): Promise<OrgUnitResponse>;
    delete(id: string): Promise<void>;
    addKpis(id: string, kpiCodes: string[]): Promise<void>;
    removeKpis(id: string, kpiCodes: string[]): Promise<void>;
    addUsers(id: string, userIds: string[]): Promise<void>;
    removeUsers(id: string, userIds: string[]): Promise<void>;
}
