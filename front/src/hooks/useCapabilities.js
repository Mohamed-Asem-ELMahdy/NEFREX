import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { capabilityService } from "../services/capabilityService";

export const CAPABILITY_KEYS = {
    all: ["capabilities"],
    detail: (code) => ["capabilities", code],
};

export const useCapabilities = () => {
    return useQuery({
        queryKey: CAPABILITY_KEYS.all,
        queryFn: async () => {
            const res = await capabilityService.getAll();
            if (!res.success) throw new Error("حدث خطأ أثناء تحميل القدرات");
            return res.data || [];
        },
    });
};

export const useCapabilityMutations = () => {
    const queryClient = useQueryClient();

    // 1. Create Mutation
    const createMutation = useMutation({
        mutationFn: async (payload) => {
            const res = await capabilityService.create(payload);
            if (!res.success) throw new Error(res.message || "حدث خطأ أثناء الإضافة");
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.all }); // Refresh the list
        },
    });

    // 2. Update Mutation
    const updateMutation = useMutation({
        mutationFn: async ({ code, payload }) => {
            const res = await capabilityService.update(code, payload);
            if (!res.success) throw new Error(res.message || "حدث خطأ أثناء التعديل");
            return res.data;
        },
        onSuccess: (_, payload) => {
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.all }); // Refresh the list
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.detail(payload.code) }); // Refresh the specific detail cache
        },
    });

    // 3. Toggle Status
    const toggleStatusMutation = useMutation({
        mutationFn: async ({ code, nextStatus }) => {
            const res = await capabilityService.update(code, { status: nextStatus });
            if (!res.success) throw new Error(res.message || "حدث خطأ أثناء تحديث الحالة");
            return res.data;
        },
        onSuccess: (_, item) => {
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.all }); // Refresh the list
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.detail(item.code) }); // Refresh the specific detail cache
        },
    });

    // 4. Delete Mutation
    const deleteMutation = useMutation({
        mutationFn: async (code) => {
            const res = await capabilityService.delete(code);
            if (!res.success) throw new Error(res.message || "حدث خطأ أثناء الحذف");
            return res.data;
        },
        onSuccess: (_, code) => {
            queryClient.invalidateQueries({ queryKey: CAPABILITY_KEYS.all }); // Refresh the list
            queryClient.removeQueries({ queryKey: CAPABILITY_KEYS.detail(code) }); // Refresh the specific detail cache
        },
    });

    return { createMutation, updateMutation, toggleStatusMutation, deleteMutation };
};
