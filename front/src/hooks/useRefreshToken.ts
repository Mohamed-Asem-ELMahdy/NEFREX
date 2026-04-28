import { useEffect, useRef } from "react";
import { useRefreshToken } from "./useAuth";

// Refresh tokens every 23 hours to ensure the user stays logged in without interruption.
const REFRESH_INTERVAL_MS = 23 * 60 * 60 * 1000; // 23 hours

export const useTokenRefreshInterval = () => {
    const refreshMutation = useRefreshToken();
    const intervalRef = useRef<number | null>(null);

    useEffect(() => {
        const refreshTokenIfNeeded = async () => {
            const token = localStorage.getItem("refresh_token");
            if (!token) return;

            const result = await refreshMutation.mutateAsync(token);
            if (result.access) {
                localStorage.setItem("access_token", result.access);
            }
        };

        intervalRef.current = window.setInterval(refreshTokenIfNeeded, REFRESH_INTERVAL_MS);

        return () => {
            if (intervalRef.current) {
                window.clearInterval(intervalRef.current);
            }
        };
    }, [refreshMutation]);

    return null;
};
