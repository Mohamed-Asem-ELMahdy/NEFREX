import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { taskService } from "../services/taskService";

// Map Enum codes to the keys used in status_counts
const statusMap = {
    AC: "active",
    NA: "inactive",
    CP: "completed",
    PN: "pending",
    IP: "in_progress",
    CL: "closed",
};

export const TASK_KEYS = {
    all: ["tasks"],
    detail: (id) => ["tasks", id],
};

export const useTasks = () => {
    return useQuery({
        queryKey: TASK_KEYS.all,
        queryFn: () => taskService.getAll(),
    });
};

export const useTaskMutations = () => {
    const queryClient = useQueryClient();

    // Helper to handle rolling back the cache if an optimistic update fails
    const rollback = (context) => {
        if (context?.previousData) {
            queryClient.setQueryData(TASK_KEYS.all, context.previousData);
        }
    };

    // 1. Create
    const createMutation = useMutation({
        mutationFn: (payload) => taskService.create(payload),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: TASK_KEYS.all }), // Refetch the list after creating a new task
    });

    // 2. Update (OPTIMISTIC)
    const updateMutation = useMutation({
        mutationFn: ({ id, payload }) => taskService.update(id, payload),
        onMutate: async ({ id, payload, currentStatus }) => {
            await queryClient.cancelQueries({ queryKey: TASK_KEYS.all });
            const previousData = queryClient.getQueryData(TASK_KEYS.all);

            queryClient.setQueryData(TASK_KEYS.all, (old) => {
                if (!old) return old;

                // 1. Check if status is actually changing
                const isStatusChanging = payload.status && payload.status !== currentStatus;

                let updatedCounts = { ...old.status_counts };

                if (isStatusChanging) {
                    const oldKey = statusMap[currentStatus];
                    const newKey = statusMap[payload.status];

                    updatedCounts = {
                        ...updatedCounts,
                        ...(oldKey && {
                            [oldKey]: Math.max(0, (old.status_counts[oldKey] || 1) - 1),
                        }),
                        ...(newKey && { [newKey]: (old.status_counts[newKey] || 0) + 1 }),
                    };
                }

                return {
                    ...old,
                    // Update the results list
                    results: old.results.map((t) =>
                        String(t.id) === String(id) ? { ...t, ...payload } : t
                    ),
                    // Apply updated counters only if status changed
                    status_counts: updatedCounts,
                };
            });

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: TASK_KEYS.all }); // Refetch the list to ensure we have the latest data
            queryClient.invalidateQueries({ queryKey: TASK_KEYS.detail(variables.id) }); // Refetch the detail query for the updated task
        },
    });

    // 3. Toggle Status (OPTIMISTIC)
    const toggleStatusMutation = useMutation({
        mutationFn: ({ id, nextStatus }) => taskService.update(id, { status: nextStatus }),
        onMutate: async ({ id, nextStatus, currentStatus }) => {
            await queryClient.cancelQueries({ queryKey: TASK_KEYS.all });
            const previousData = queryClient.getQueryData(TASK_KEYS.all);

            queryClient.setQueryData(TASK_KEYS.all, (old) => {
                if (!old) return old;

                const oldKey = statusMap[currentStatus];
                const newKey = statusMap[nextStatus];

                return {
                    ...old,
                    // Update the results list
                    results: old.results.map((t) =>
                        String(t.id) === String(id) ? { ...t, status: nextStatus } : t
                    ),
                    // Update the counters
                    status_counts: {
                        ...old.status_counts,
                        ...(oldKey && {
                            [oldKey]: Math.max(0, (old.status_counts[oldKey] || 1) - 1),
                        }),
                        ...(newKey && { [newKey]: (old.status_counts[newKey] || 0) + 1 }),
                    },
                };
            });

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: TASK_KEYS.all }); // Refetch the list to ensure we have the latest data
            queryClient.invalidateQueries({ queryKey: TASK_KEYS.detail(variables.id) }); // Refetch the detail query for the updated task
        },
    });

    // 4. Delete (OPTIMISTIC)
    const deleteMutation = useMutation({
        mutationFn: ({ id }) => taskService.delete(id),
        onMutate: async ({ id, status }) => {
            await queryClient.cancelQueries({ queryKey: TASK_KEYS.all });
            const previousData = queryClient.getQueryData(TASK_KEYS.all);

            const statusKey = statusMap[status];

            queryClient.setQueryData(TASK_KEYS.all, (old) => {
                if (!old) return old;
                return {
                    ...old,
                    // 1. Remove the task from the results list
                    results: old.results.filter((t) => String(t.id) !== String(id)),

                    // 2. Decrement the specific counter
                    status_counts: {
                        ...old.status_counts,
                        ...(statusKey && {
                            [statusKey]: Math.max(0, (old.status_counts[statusKey] || 1) - 1),
                        }),
                    },
                };
            });

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSuccess: (_, variables) => {
            queryClient.removeQueries({ queryKey: TASK_KEYS.detail(variables.id) });
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: TASK_KEYS.all }); // Refetch the list to ensure we have the latest data
        },
    });

    return { createMutation, updateMutation, toggleStatusMutation, deleteMutation };
};
