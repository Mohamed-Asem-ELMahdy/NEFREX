import { OrgUnit, OrgUnitResponse } from "@/types/OrgUnit";
import { OrgUnitApiClient } from "@/services/api/orgUnitApi";
import { IOrgUnitService } from "./interfaces/IOrgUnitService";

const orgUnitService: IOrgUnitService = new OrgUnitApiClient();

export const getOrgUnits = async (): Promise<OrgUnitResponse[]> => {
    return await orgUnitService.getAll();
};

export const getOrgUnitById = async (id: string): Promise<OrgUnitResponse> => {
    return await orgUnitService.getById(id);
};

export const addOrgUnit = async (data: OrgUnit): Promise<OrgUnitResponse> => {
    return await orgUnitService.create(data);
};

export const editOrgUnit = async ({
    id,
    data,
}: {
    id: string;
    data: Partial<OrgUnit>;
}): Promise<OrgUnitResponse> => {
    return await orgUnitService.update(id, data);
};

export const deleteOrgUnit = async (id: string): Promise<void> => {
    await orgUnitService.delete(id);
};

export const addKpisToOrgUnit = async ({
    id,
    kpiCodes,
}: {
    id: string;
    kpiCodes: string[];
}): Promise<void> => {
    await orgUnitService.addKpis(id, kpiCodes);
};

export const removeKpisFromOrgUnit = async ({
    id,
    kpiCodes,
}: {
    id: string;
    kpiCodes: string[];
}): Promise<void> => {
    await orgUnitService.removeKpis(id, kpiCodes);
};

export const addUsersToOrgUnit = async ({
    id,
    userIds,
}: {
    id: string;
    userIds: string[];
}): Promise<void> => {
    await orgUnitService.addUsers(id, userIds);
};

export const removeUsersFromOrgUnit = async ({
    id,
    userIds,
}: {
    id: string;
    userIds: string[];
}): Promise<void> => {
    await orgUnitService.removeUsers(id, userIds);
};
