import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { capabilityService } from "../services/capabilityService";

export const CAPABILITY_KEYS = {
    all: ["capabilities"],
    detail: (code) => ["capabilities", code],
};

export const useCapabilities = () => {
    return useQuery({
        queryKey: CAPABILITY_KEYS.all,
        queryFn: () => capabilityService.getAll(),
    });
};

export const useCapabilityMutations = () => {
    const queryClient = useQueryClient();

    // Helper to handle rolling back the cache if an optimistic update fails
    const rollback = (context) => {
        if (context?.previousData) {
            queryClient.setQueryData(CAPABILITY_KEYS.all, context.previousData);
        }
    };

    // 1. Create
    const createMutation = useMutation({
        mutationFn: (payload) => capabilityService.create(payload),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.all }), // Refetch the list after creating a new capability
    });

    // 2. Update (OPTIMISTIC)
    const updateMutation = useMutation({
        mutationFn: ({ code, payload }) => capabilityService.update(code, payload),
        onMutate: async ({ code, payload }) => {
            await queryClient.cancelQueries({ queryKey: CAPABILITY_KEYS.all });
            const previousData = queryClient.getQueryData(CAPABILITY_KEYS.all);

            queryClient.setQueryData(CAPABILITY_KEYS.all, (old) =>
                old?.map((c) => (String(c.code) === String(code) ? { ...c, ...payload } : c))
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.all }); // Refetch the list to ensure we have the latest data
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.detail(variables.code) }); // Refetch the detail query for the updated capability
        },
    });

    // 3. Toggle Status (OPTIMISTIC)
    const toggleStatusMutation = useMutation({
        mutationFn: ({ code, nextStatus }) =>
            capabilityService.update(code, { status: nextStatus }),
        onMutate: async ({ code, nextStatus }) => {
            await queryClient.cancelQueries({ queryKey: CAPABILITY_KEYS.all });
            const previousData = queryClient.getQueryData(CAPABILITY_KEYS.all);

            queryClient.setQueryData(CAPABILITY_KEYS.all, (old) =>
                old?.map((c) =>
                    String(c.code) === String(code) ? { ...c, status: nextStatus } : c
                )
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.all }); // Refetch the list to ensure we have the latest data
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.detail(variables.code) }); // Refetch the detail query for the updated capability
        },
    });

    // 4. Delete (OPTIMISTIC)
    const deleteMutation = useMutation({
        mutationFn: (code) => capabilityService.delete(code),
        onMutate: async (code) => {
            await queryClient.cancelQueries({ queryKey: CAPABILITY_KEYS.all });
            const previousData = queryClient.getQueryData(CAPABILITY_KEYS.all);

            queryClient.setQueryData(CAPABILITY_KEYS.all, (old) =>
                old?.filter((c) => String(c.code) !== String(code))
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSuccess: (_, code) => {
            queryClient.removeQueries({ queryKey: CAPABILITY_KEYS.detail(code) });
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.all }); // Refetch the list to ensure we have the latest data
        },
    });

    return { createMutation, updateMutation, toggleStatusMutation, deleteMutation };
};
