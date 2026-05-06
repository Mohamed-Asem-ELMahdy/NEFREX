export interface LoginCredentials {
    email: string;
    password: string;
}

export interface AuthResponse {
    access: string;
    refresh: string;
}

export interface AuthResponseError {
    detail: string;
}

export interface RegisterCredentials {
    username: string;
    email: string;
    password: string;
    password2: string;
    status?: string;
}

export interface RegisterResponse {
    message: string;
}

export interface RegisterResponseError {
    email?: string;
    username?: string;
    password?: string;
    non_field_errors?: string;
    message?: string;
}

export interface UserInfo {
    user_id: string;
    username: string;
    email: string;
    status: string;
    org_unit?: string;
}

/** Shape returned by GET /api/v1/users/users/ (UserDataSerializer) */
export interface UserListItem {
    id: string;
    username: string;
    org_unit?: string;
}

export interface RefreshResponse {
    access: string;
}

export interface ResponseError {
    detail: string;
    code: string;
}
