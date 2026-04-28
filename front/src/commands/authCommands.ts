import { UseMutationResult } from "@tanstack/react-query";
import {
    LoginCredentials,
    RegisterCredentials,
    AuthResponse,
    AuthResponseError,
    RegisterResponse,
    RegisterResponseError,
    RefreshResponse,
    ResponseError,
} from "@/types/Auth";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export const useLoginCommand = (
    loginMutation: UseMutationResult<AuthResponse, AuthResponseError, LoginCredentials>
) => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const execute = async (credentials: LoginCredentials) => {
        const result = await loginMutation.mutateAsync(credentials);
        // store tokens in localStorage only if login successful
        localStorage.setItem("access_token", result.access);
        localStorage.setItem("refresh_token", result.refresh);
        // login with the user
        login();
        // Redirect user after login
        navigate("/dashboard");
    };

    return { execute };
};

export const useRegisterCommand = (
    registerMutation: UseMutationResult<
        RegisterResponse,
        RegisterResponseError,
        RegisterCredentials
    >
) => {
    const navigate = useNavigate();

    const execute = async (credentials: RegisterCredentials) => {
        // TODO: update failure handling once implemented in the API
        await registerMutation.mutateAsync(credentials);
        // Only redirect on successful registration
        navigate("/login");
    };

    return { execute };
};

export const useLogoutCommand = (logoutMutation: UseMutationResult<void, Error, string>) => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const execute = async () => {
        const token = localStorage.getItem("refresh_token");
        if (!token) return;
        try {
            await logoutMutation.mutateAsync(token);
        } finally {
            // Clear token from localStorage
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            // Update auth context
            logout();
            // Redirect to login
            navigate("/login");
        }
    };

    return { execute };
};

// TODO: either use this in the autorefresh hook or delete it
export const useRefreshTokenCommand = (
    refreshMutation: UseMutationResult<RefreshResponse, ResponseError, string>
) => {
    const navigate = useNavigate();
    const { login, logout } = useAuth();

    const execute = async () => {
        const token = localStorage.getItem("refresh_token");
        if (!token) {
            navigate("/login");
            return;
        }
        try {
            const result = await refreshMutation.mutateAsync(token);
            // Update token in localStorage
            localStorage.setItem("access_token", result.access);
            // Update auth context
            login();
        } catch (error) {
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            logout();
            navigate("/login");
            throw error;
        }
    };

    return { execute };
};
