import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

// PublicRoute component ensures only unauthenticated users can access login/register pages
// Authenticated users are redirected to dashboard
const PublicRoute = ({ children }) => {
    const { user } = useAuth();

    // If user is authenticated, redirect to dashboard
    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    // Otherwise, render the public page (login/register)
    return children;
};

export default PublicRoute;
