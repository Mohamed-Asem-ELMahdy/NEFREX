import {
    EvidenceResponse,
    EvidenceUploadPayload,
    EvidenceUpdatePayload,
    EvidenceFilters,
    EvidenceObservation,
} from "@/types/Evidence";
import { SelectOption } from "@/types/common";
import { EvidenceApiClient } from "@/services/api/evidenceApi";
import { observationService } from "./observationService";
import { getObservationLabel } from "@/utils/observation";

const evidenceClient = new EvidenceApiClient();

export const getEvidences = async (filters?: EvidenceFilters): Promise<EvidenceResponse[]> => {
    return await evidenceClient.getAll(filters);
};

export const getEvidenceById = async (id: string): Promise<EvidenceResponse> => {
    return await evidenceClient.getById(id);
};

export const uploadEvidence = async (payload: EvidenceUploadPayload): Promise<EvidenceResponse> => {
    return await evidenceClient.upload(payload);
};

export const updateEvidence = async ({
    id,
    data,
}: {
    id: string;
    data: EvidenceUpdatePayload;
}): Promise<void> => {
    await evidenceClient.update(id, data);
};

export const deleteEvidence = async (id: string): Promise<void> => {
    await evidenceClient.delete(id);
};

/**
 * Fetch all observations and map them to SelectOption[] for the dropdown.
 * Label shows: "variable (academic_term)"
 */
export const getObservationOptions = async (): Promise<SelectOption[]> => {
    const observations = (await observationService.getAll()) as EvidenceObservation[];
    return observations.map((obs) => ({
        value: obs.id,
        label: `${getObservationLabel(obs.variable)} (${obs.academic_term})`,
    }));
};
