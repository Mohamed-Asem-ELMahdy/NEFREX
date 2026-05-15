import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "../services/userService";

export const USER_KEYS = {
    all: ["users"],
    detail: (id) => ["users", id],
};

export const useUsers = () => {
    return useQuery({
        queryKey: USER_KEYS.all,
        queryFn: () => userService.getAll(),
    });
};

export const useUserMutations = () => {
    const queryClient = useQueryClient();

    // Helper to handle rolling back the cache if an optimistic update fails
    const rollback = (context) => {
        if (context?.previousData) {
            queryClient.setQueryData(USER_KEYS.all, context.previousData);
        }
    };

    // 1. Create
    const createMutation = useMutation({
        mutationFn: (payload) => userService.create(payload),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: USER_KEYS.all }), // Refetch the list after creating a new user
    });

    // 2. Update (OPTIMISTIC)
    const updateMutation = useMutation({
        mutationFn: ({ id, payload }) => userService.update(id, payload),
        onMutate: async ({ id, payload }) => {
            await queryClient.cancelQueries({ queryKey: USER_KEYS.all });
            const previousData = queryClient.getQueryData(USER_KEYS.all);

            queryClient.setQueryData(USER_KEYS.all, (old) =>
                old?.map((u) => (String(u.id) === String(id) ? { ...u, ...payload } : u))
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: USER_KEYS.all }); // Refetch the list to ensure we have the latest data
            queryClient.invalidateQueries({ queryKey: USER_KEYS.detail(variables.id) }); // Refetch the detail query for the updated user
        },
    });

    // 3. Toggle Status (OPTIMISTIC)
    const toggleStatusMutation = useMutation({
        mutationFn: ({ id, nextStatus }) => userService.update(id, { is_active: nextStatus }),
        onMutate: async ({ id, nextStatus }) => {
            await queryClient.cancelQueries({ queryKey: USER_KEYS.all });
            const previousData = queryClient.getQueryData(USER_KEYS.all);

            queryClient.setQueryData(USER_KEYS.all, (old) =>
                old?.map((u) => (String(u.id) === String(id) ? { ...u, is_active: nextStatus } : u))
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: USER_KEYS.all }); // Refetch the list to ensure we have the latest data
            queryClient.invalidateQueries({ queryKey: USER_KEYS.detail(variables.id) }); // Refetch the detail query for the updated user
        },
    });

    // 4. Delete (OPTIMISTIC)
    const deleteMutation = useMutation({
        mutationFn: ({ id }) => userService.delete(id),
        onMutate: async ({ id }) => {
            await queryClient.cancelQueries({ queryKey: USER_KEYS.all });
            const previousData = queryClient.getQueryData(USER_KEYS.all);

            queryClient.setQueryData(USER_KEYS.all, (old) =>
                old?.filter((u) => String(u.id) !== String(id))
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSuccess: (_, variables) => {
            queryClient.removeQueries({ queryKey: USER_KEYS.detail(variables.id) });
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: USER_KEYS.all }); // Refetch the list to ensure we have the latest data
        },
    });

    return { createMutation, updateMutation, toggleStatusMutation, deleteMutation };
};
