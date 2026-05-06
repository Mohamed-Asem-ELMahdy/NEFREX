import {
    LoginCredentials,
    RegisterCredentials,
    AuthResponse,
    RegisterResponse,
    RefreshResponse,
    UserListItem,
} from "@/types/Auth";
import { IAuthService } from "../interfaces/IAuthService";
import { fetchClient } from "@/utils/fetchClient";
import { END_POINTS } from "@/../endpoints";

const API_ENDPOINT = END_POINTS.AUTH;

export class AuthApiClient implements IAuthService {
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        return await fetchClient(API_ENDPOINT.LOGIN, {
            method: "POST",
            body: JSON.stringify(credentials),
        });
    }

    async register(credentials: RegisterCredentials): Promise<RegisterResponse> {
        return await fetchClient(API_ENDPOINT.REGISTER, {
            method: "POST",
            body: JSON.stringify(credentials),
        });
    }

    async logout(refreshToken: string): Promise<void> {
        return await fetchClient(API_ENDPOINT.LOGOUT, {
            method: "POST",
            body: JSON.stringify({ refresh: refreshToken }),
        });
    }

    async refreshToken(token: string): Promise<RefreshResponse> {
        return await fetchClient(API_ENDPOINT.REFRESH, {
            method: "POST",
            body: JSON.stringify({ refresh: token }),
        });
    }
}

export const getAllUsers = async (): Promise<UserListItem[]> => {
    return (await fetchClient(END_POINTS.USERS.GET_ALL)) as UserListItem[];
};
