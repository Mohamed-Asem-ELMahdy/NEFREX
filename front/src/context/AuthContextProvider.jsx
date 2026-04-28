import React, { useState, useCallback } from "react";
import { decodeToken } from "react-jwt";
import { buildUser } from "@/utils/jwt";
import { AuthContext } from "./authContext";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const token = localStorage.getItem("access_token");
        if (!token) return null;
        return buildUser(decodeToken(token));
    });

    const login = useCallback(() => {
        // Read token fresh from localStorage each time
        const token = localStorage.getItem("access_token");
        if (!token) return;
        const userData = buildUser(decodeToken(token));
        if (!userData) {
            // Token is expired or invalid - clean up
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            setUser(null);
            return;
        }
        setUser(userData);
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        setUser(null);
    }, []);

    return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};
