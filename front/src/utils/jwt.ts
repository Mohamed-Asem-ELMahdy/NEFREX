import { UserInfo } from "@/types/Auth";

export function buildUser(decoded: Record<string, unknown> | null): UserInfo | null {
    if (!decoded) return null;
    if (decoded.exp && (decoded.exp as number) * 1000 < Date.now()) return null;
    return {
        user_id: decoded.user_id as string,
        username: decoded.username as string,
        email: decoded.email as string,
        status: decoded.status as string,
        org_unit: decoded.org_unit as string,
    };
}
