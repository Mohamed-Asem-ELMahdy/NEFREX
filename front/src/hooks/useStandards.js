import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { standardService } from "../services/standardService";

export const STANDARD_KEYS = {
    all: ["standards"],
    detail: (code) => ["standards", code],
};

export const useStandards = () => {
    return useQuery({
        queryKey: STANDARD_KEYS.all,
        queryFn: async () => {
            const res = await standardService.getAll();
            if (!res.success) throw new Error("حدث خطأ أثناء تحميل البيانات");
            return res.data || [];
        },
    });
};

export const useStandardMutations = () => {
    const queryClient = useQueryClient();

    // 1. Create Mutation
    const createMutation = useMutation({
        mutationFn: async (payload) => {
            const res = await standardService.create(payload);
            if (!res.success) throw new Error(res.message || "حدث خطأ أثناء الإضافة");
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.all }); // Refresh the list
        },
    });

    // 2. Update Mutation
    const updateMutation = useMutation({
        mutationFn: async ({ code, payload }) => {
            const res = await standardService.update(code, payload);
            if (!res.success) throw new Error(res.message || "حدث خطأ أثناء التعديل");
            return res.data;
        },
        onSuccess: (_, payload) => {
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.all }); // Refresh the list
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.detail(payload.code) }); // Refresh the specific detail cache
        },
    });

    // 3. Toggle Status
    const toggleStatusMutation = useMutation({
        mutationFn: async ({ code, nextStatus }) => {
            const res = await standardService.update(code, { status: nextStatus });
            if (!res.success) throw new Error(res.message || "حدث خطأ أثناء تحديث الحالة");
            return res.data;
        },
        onSuccess: (_, item) => {
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.all }); // Refresh the list
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.detail(item.code) }); // Refresh the specific detail cache
        },
    });

    // 4. Delete Mutation
    const deleteMutation = useMutation({
        mutationFn: async (code) => {
            const res = await standardService.delete(code);
            if (!res.success) throw new Error(res.message || "حدث خطأ أثناء الحذف");
            return res.data;
        },
        onSuccess: (_, code) => {
            queryClient.invalidateQueries({ queryKey: STANDARD_KEYS.all }); // Refresh the list
            queryClient.removeQueries({ queryKey: STANDARD_KEYS.detail(code) }); // delete the specific detail cache
        },
    });

    return { createMutation, updateMutation, toggleStatusMutation, deleteMutation };
};
