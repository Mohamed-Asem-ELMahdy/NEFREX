import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { academicTermService } from "../services/academicTermService";

export const ACADEMIC_TERM_KEYS = {
    all: ["academicTerms"],
    detail: (id) => ["academicTerms", id],
};

export const useAcademicTerms = () => {
    return useQuery({
        queryKey: ACADEMIC_TERM_KEYS.all,
        queryFn: () => academicTermService.getAll(),
    });
};

export const useAcademicTermMutations = () => {
    const queryClient = useQueryClient();

    // Helper to handle rolling back the cache if an optimistic update fails
    const rollback = (context) => {
        if (context?.previousData) {
            queryClient.setQueryData(ACADEMIC_TERM_KEYS.all, context.previousData);
        }
    };

    // 1. Create Mutation
    const createMutation = useMutation({
        mutationFn: (payload) => academicTermService.create(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ACADEMIC_TERM_KEYS.all }); // Refresh the list
        },
    });

    // 2. Update Mutation (OPTIMISTIC)
    const updateMutation = useMutation({
        mutationFn: ({ id, payload }) => academicTermService.update(id, payload),
        onMutate: async ({ id, payload }) => {
            await queryClient.cancelQueries({ queryKey: ACADEMIC_TERM_KEYS.all });
            const previousData = queryClient.getQueryData(ACADEMIC_TERM_KEYS.all);

            queryClient.setQueryData(ACADEMIC_TERM_KEYS.all, (old) =>
                old?.map((term) =>
                    String(term.id) === String(id) ? { ...term, ...payload } : term
                )
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: ACADEMIC_TERM_KEYS.all }); // Refresh the list
            queryClient.invalidateQueries({ queryKey: ACADEMIC_TERM_KEYS.detail(variables.id) }); // Refresh the specific detail cache
        },
    });

    // 3. Toggle Status (OPTIMISTIC)
    const toggleStatusMutation = useMutation({
        mutationFn: ({ id, nextStatus }) => academicTermService.update(id, { status: nextStatus }),
        onMutate: async ({ id, nextStatus }) => {
            await queryClient.cancelQueries({ queryKey: ACADEMIC_TERM_KEYS.all });
            const previousData = queryClient.getQueryData(ACADEMIC_TERM_KEYS.all);

            queryClient.setQueryData(ACADEMIC_TERM_KEYS.all, (old) =>
                old?.map((term) =>
                    String(term.id) === String(id) ? { ...term, status: nextStatus } : term
                )
            );

            return { previousData };
        },
        onError: (err, variables, context) => rollback(context),
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: ACADEMIC_TERM_KEYS.all }); // Refresh the list
            queryClient.invalidateQueries({ queryKey: ACADEMIC_TERM_KEYS.detail(variables.id) }); // Refresh the specific detail cache
        },
    });

    // 4. Delete Mutation (OPTIMISTIC)
    const deleteMutation = useMutation({
        mutationFn: (id) => academicTermService.delete(id),
        onMutate: async (id) => {
            await queryClient.cancelQueries({ queryKey: ACADEMIC_TERM_KEYS.all });
            const previousData = queryClient.getQueryData(ACADEMIC_TERM_KEYS.all);

            queryClient.setQueryData(ACADEMIC_TERM_KEYS.all, (old) =>
                old?.filter((term) => String(term.id) !== String(id))
            );

            return { previousData };
        },
        onError: (err, id, context) => rollback(context),
        onSuccess: (_, id) => {
            queryClient.removeQueries({ queryKey: ACADEMIC_TERM_KEYS.detail(id) }); // Remove the specific detail cache on successful deletion
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ACADEMIC_TERM_KEYS.all }); // Refresh the specific detail cache
        },
    });

    return { createMutation, updateMutation, toggleStatusMutation, deleteMutation };
};
