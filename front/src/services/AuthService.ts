import {
    LoginCredentials,
    RegisterCredentials,
    AuthResponse,
    RegisterResponse,
    RefreshResponse,
} from "@/types/Auth";
import { AuthApiClient } from "@/services/api/authApi";
import { IAuthService } from "./interfaces/IAuthService";

const getAuthService = (): IAuthService => {
    return new AuthApiClient();
};

const authService = getAuthService();

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
    return await authService.login(credentials);
};

export const register = async (credentials: RegisterCredentials): Promise<RegisterResponse> => {
    return await authService.register(credentials);
};

export const logout = async (refreshToken: string): Promise<void> => {
    return await authService.logout(refreshToken);
};

export const refreshToken = async (token: string): Promise<RefreshResponse> => {
    return await authService.refreshToken(token);
};
