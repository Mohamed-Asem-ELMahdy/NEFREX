import {
    useMutation,
    useQueryClient,
    type UseMutationOptions,
    type QueryKey,
} from "@tanstack/react-query";
/**
 * Create a reusable React Query mutation hook factory.
 *
 * This helper standardizes a common pattern:
 * - run a mutation function
 * - then invalidate a specific query key on success
 * - while still allowing per-mutation customization via `options`
 *
 * @typeParam TData - The mutation result type (what the API returns).
 * @typeParam TVariables - The variables passed to the mutation function.
 * @typeParam TError - The error type exposed by React Query (defaults to `unknown`).
 * @typeParam TContext - The context type returned from `onMutate` (defaults to `unknown`).
 *
 * @param mutationFn - Async function that performs the mutation.
 * @param queryKey - Query key to invalidate after a successful mutation.
 * @param options - Standard React Query mutation options (retry, onError, onMutate, onSettled, etc.).
 *                 Note: your `options.onSuccess` will still run, after invalidation.
 *
 * @returns A hook (e.g. `useDeleteX`) that returns `useMutation(...)`'s result.
 *
 * @example
 * const useDeleteMeasurement = createMutation<void, string>(
 *   (id) => api.measurements.delete(id),
 *   ["measurements"],
 *   {
 *     onError: (err) => console.error(err),
 *   }
 * );
 *
 * // usage inside a component:
 * const del = useDeleteMeasurement();
 * del.mutate("123");
 */
export function createMutation<TData, TVariables, TError = unknown, TContext = unknown>(
    mutationFn: (variables: TVariables) => Promise<TData>,
    queryKey: QueryKey,
    options?: UseMutationOptions<TData, TError, TVariables, TContext>
) {
    return () => {
        const queryClient = useQueryClient();

        return useMutation<TData, TError, TVariables, TContext>({
            mutationFn,

            ...options,
            onSuccess: (data, variables, context, mutationContext) => {
                queryClient.invalidateQueries({ queryKey });
                options?.onSuccess?.(data, variables, context, mutationContext);
            },
        });
    };
}
