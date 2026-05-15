import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { standardService } from "../services/standardService";

export const STANDARD_KEYS = {
    all: ["standards"],
    detail: (code) => ["standards", code],
};

export const useStandards = () => {
    return useQuery({
        queryKey: STANDARD_KEYS.all,
        queryFn: () => standardService.getAll(),
    });
};

export const useStandardMutations = () => {
    const queryClient = useQueryClient();

    // Helper to handle rolling back the cache if an optimistic update fails
    const rollback = (context) => {
        if (context?.previousData) {
            queryClient.setQueryData(STANDARD_KEYS.all, context.previousData);
        }
    };

    // 1. Create
    const createMutation = useMutation({
        mutationFn: (payload) => standardService.create(payload),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.all }), // Refetch the list after creating a new standard
    });

    // 2. Update (OPTIMISTIC)
    const updateMutation = useMutation({
        mutationFn: ({ code, payload }) => standardService.update(code, payload),
        onMutate: async ({ code, payload }) => {
            await queryClient.cancelQueries({ queryKey: STANDARD_KEYS.all });
            const previousData = queryClient.getQueryData(STANDARD_KEYS.all);

            queryClient.setQueryData(STANDARD_KEYS.all, (old) =>
                old?.map((s) => (String(s.code) === String(code) ? { ...s, ...payload } : s))
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.all }); // Refetch the list to ensure we have the latest data
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.detail(variables.code) }); // Refetch the detail query for the updated standard
        },
    });

    // 3. Toggle Status (OPTIMISTIC)
    const toggleStatusMutation = useMutation({
        mutationFn: ({ code, nextStatus }) => standardService.update(code, { status: nextStatus }),
        onMutate: async ({ code, nextStatus }) => {
            await queryClient.cancelQueries({ queryKey: STANDARD_KEYS.all });
            const previousData = queryClient.getQueryData(STANDARD_KEYS.all);

            queryClient.setQueryData(STANDARD_KEYS.all, (old) =>
                old?.map((s) =>
                    String(s.code) === String(code) ? { ...s, status: nextStatus } : s
                )
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.all }); // Refetch the list to ensure we have the latest data
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.detail(variables.code) }); // Refetch the detail query for the updated standard
        },
    });

    // 4. Delete (OPTIMISTIC)
    const deleteMutation = useMutation({
        mutationFn: (code) => standardService.delete(code),
        onMutate: async (code) => {
            await queryClient.cancelQueries({ queryKey: STANDARD_KEYS.all });
            const previousData = queryClient.getQueryData(STANDARD_KEYS.all);

            queryClient.setQueryData(STANDARD_KEYS.all, (old) =>
                old?.filter((s) => String(s.code) !== String(code))
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSuccess: (_, code) => {
            queryClient.removeQueries({ queryKey: STANDARD_KEYS.detail(code) });
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.all }); // Refetch the list to ensure we have the latest data
        },
    });

    return { createMutation, updateMutation, toggleStatusMutation, deleteMutation };
};
