import React, { createContext, useContext, useState, useEffect } from "react";

const LayoutContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useLayout = () => {
    const context = useContext(LayoutContext);
    if (!context) throw new Error("useLayout must be used within LayoutProvider");
    return context;
};

export const LayoutProvider = ({ children }) => {
    const [collapsed, setCollapsed] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [showMobileSidebar, setShowMobileSidebar] = useState(false);
    const [isBlurred, setIsBlurred] = useState(false);

    // Handle Responsive Logic
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    return (
        <LayoutContext.Provider
            value={{
                collapsed,
                setCollapsed,
                isMobile,
                showMobileSidebar,
                setShowMobileSidebar,
                isBlurred,
                setIsBlurred,
            }}
        >
            {children}
        </LayoutContext.Provider>
    );
};
