import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};

export const AuthProvider = ({ children }) => {
    // 1. Initialize with a mock user (or null if you want them logged out by default)
    const [user, setUser] = useState({
        id: 1,
        name: "محمود صابر",
        email: "mahmoud@nefrex.com",
        avatar: "",
    });

    // 2. Mock Login Function (You will replace this with real API call later)
    const login = (userData) => {
        setUser(userData);
    };

    // 3. Mock Logout Function
    const logout = () => {
        setUser(null);
    };

    return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};
