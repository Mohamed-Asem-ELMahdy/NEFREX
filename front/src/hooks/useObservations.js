import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { observationService } from "../services/observationService";

export const OBSERVATION_KEYS = {
    all: ["observations"],
    detail: (id) => ["observations", id],
};

export const useObservations = () => {
    return useQuery({
        queryKey: OBSERVATION_KEYS.all,
        queryFn: () => observationService.getAll(),
    });
};

export const useObservationMutations = () => {
    const queryClient = useQueryClient();

    // Helper to handle rolling back the cache if an optimistic update fails
    const rollback = (context) => {
        if (context?.previousData) {
            queryClient.setQueryData(OBSERVATION_KEYS.all, context.previousData);
        }
    };

    // 1. Create Mutation
    const createMutation = useMutation({
        mutationFn: (payload) => observationService.create(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: OBSERVATION_KEYS.all }); // Refresh the list
        },
    });

    // 2. Update Mutation (OPTIMISTIC)
    const updateMutation = useMutation({
        mutationFn: ({ id, payload }) => observationService.update(id, payload),
        onMutate: async ({ id, payload }) => {
            await queryClient.cancelQueries({ queryKey: OBSERVATION_KEYS.all });
            const previousData = queryClient.getQueryData(OBSERVATION_KEYS.all);

            queryClient.setQueryData(OBSERVATION_KEYS.all, (old) =>
                old?.map((obs) => (String(obs.id) === String(id) ? { ...obs, ...payload } : obs))
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: OBSERVATION_KEYS.all }); // Refresh the list
            queryClient.invalidateQueries({ queryKey: OBSERVATION_KEYS.detail(variables.id) }); // Refresh the specific detail cache
        },
    });

    // 3. Toggle Status (OPTIMISTIC)
    const toggleStatusMutation = useMutation({
        mutationFn: ({ id, nextStatus }) => observationService.update(id, { status: nextStatus }),
        onMutate: async ({ id, nextStatus }) => {
            await queryClient.cancelQueries({ queryKey: OBSERVATION_KEYS.all });
            const previousData = queryClient.getQueryData(OBSERVATION_KEYS.all);

            queryClient.setQueryData(OBSERVATION_KEYS.all, (old) =>
                old?.map((obs) =>
                    String(obs.id) === String(id) ? { ...obs, status: nextStatus } : obs
                )
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: OBSERVATION_KEYS.all }); // Refresh the list
            queryClient.invalidateQueries({ queryKey: OBSERVATION_KEYS.detail(variables.id) }); // Refresh the specific detail cache
        },
    });

    // 4. Delete Mutation (OPTIMISTIC)
    const deleteMutation = useMutation({
        mutationFn: (id) => observationService.delete(id),
        onMutate: async (id) => {
            await queryClient.cancelQueries({ queryKey: OBSERVATION_KEYS.all });
            const previousData = queryClient.getQueryData(OBSERVATION_KEYS.all);

            queryClient.setQueryData(OBSERVATION_KEYS.all, (old) =>
                old?.filter((obs) => String(obs.id) !== String(id))
            );

            return { previousData };
        },
        onError: (err, id, context) => rollback(context),
        onSuccess: (_, id) => {
            queryClient.removeQueries({ queryKey: OBSERVATION_KEYS.detail(id) }); // Remove the specific detail cache on successful deletion
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: OBSERVATION_KEYS.all }); // Refresh the specific detail cache
        },
    });

    return { createMutation, updateMutation, toggleStatusMutation, deleteMutation };
};
