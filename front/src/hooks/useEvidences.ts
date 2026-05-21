import { useQuery } from "@tanstack/react-query";
import {
    getEvidences,
    deleteEvidence,
    updateEvidence,
    uploadEvidence,
} from "@/services/EvidenceService";
import { EvidenceFilters } from "@/types/Evidence";
import { createMutation } from "./mutationFactory";

const QUERY_KEY = ["evidences"];

export const useEvidences = (filters?: EvidenceFilters) => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: [...QUERY_KEY, filters],
        queryFn: () => getEvidences(filters),
    });

    return {
        evidences: data || [],
        isLoading,
        isError,
        error,
    };
};

export const useDeleteEvidence = createMutation(deleteEvidence, QUERY_KEY);
export const useUpdateEvidence = createMutation(updateEvidence, QUERY_KEY);
export const useUploadEvidence = createMutation(uploadEvidence, QUERY_KEY);
