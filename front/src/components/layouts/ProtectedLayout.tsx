import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useTokenRefreshInterval } from "@/hooks/useRefreshToken";

export default function ProtectedRoute() {
    const { user } = useAuth();

    // Background token refresh (only runs when authenticated)
    useTokenRefreshInterval();

    // If no user is logged in, redirect to the login page
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Wrap the authenticated routes
    return <Outlet />;
}
