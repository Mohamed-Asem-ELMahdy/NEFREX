import { useMutation, useQuery } from "@tanstack/react-query";
import { login, register, logout, refreshToken } from "@/services/AuthService";
import {
    LoginCredentials,
    RegisterCredentials,
    AuthResponse,
    RegisterResponse,
    AuthResponseError,
    RegisterResponseError,
    RefreshResponse,
    ResponseError,
} from "@/types/Auth";
import { getAllUsers } from "@/services/api/authApi";
import { useContext } from "react";
import { AuthContext } from "@/context/authContext";

// Context hook to access auth state
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};

export const useLogin = () => {
    return useMutation<AuthResponse, AuthResponseError, LoginCredentials>({
        mutationFn: login,
    });
};

export const useRegister = () => {
    return useMutation<RegisterResponse, RegisterResponseError, RegisterCredentials>({
        mutationFn: register,
    });
};

export const useLogout = () => {
    return useMutation<void, Error, string>({
        mutationFn: logout,
    });
};

export const useRefreshToken = () => {
    return useMutation<RefreshResponse, ResponseError, string>({
        mutationFn: refreshToken,
    });
};

export const useUsers = () => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["users"],
        queryFn: getAllUsers,
    });

    return {
        users: data || [],
        isLoading,
        isError,
        error,
    };
};
