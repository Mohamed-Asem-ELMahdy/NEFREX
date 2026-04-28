import { createContext } from "react";
import { UserInfo } from "@/types/Auth";

export interface AuthContextType {
    user: UserInfo | null;
    login: () => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
