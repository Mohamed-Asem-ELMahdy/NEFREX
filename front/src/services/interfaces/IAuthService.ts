import {
    LoginCredentials,
    RegisterCredentials,
    AuthResponse,
    RegisterResponse,
    RefreshResponse,
} from "@/types/Auth";

export interface IAuthService {
    login(credentials: LoginCredentials): Promise<AuthResponse>;
    register(credentials: RegisterCredentials): Promise<RegisterResponse>;
    logout(refreshToken: string): Promise<void>;
    refreshToken(token: string): Promise<RefreshResponse>;
}
