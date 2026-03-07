import React from "react";
import { LayoutProvider, useLayout } from "../../context/LayoutContext";
import { useTranslation } from "react-i18next";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Home } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

// Inner component to consume the context
const LayoutContent = ({ children }) => {
    const { collapsed, isMobile, isBlurred } = useLayout();
    const { t: _ } = useTranslation();

    const blurEffect = isBlurred ? "blur-sm pointer-events-none" : "blur-0";
    return (
        <div className="min-h-screen flex bg-brand-bg text-brand-text-main font-sans selection:bg-brand-accent/20">
            <Sidebar className={blurEffect} />

            <div
                className={cn(
                    "flex-1 flex flex-col min-h-screen transition-all duration-300 ease-out",
                    !isMobile && (collapsed ? "ms-20" : "ms-64")
                )}
            >
                <Header className={blurEffect} />

                <main className="flex-1 p-6 overflow-x-hidden">
                    {children || (
                        // Default placeholder if no child content
                        <div className="bg-white rounded-2xl border border-brand-border shadow-sm h-full min-h-[500px] flex flex-col items-center justify-center text-slate-400">
                            <Home size={64} className="mb-4 opacity-20" />
                            <p>{_("home_content")}</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

// Export the wrapped component
export default function AppLayout({ children }) {
    return (
        <LayoutProvider>
            <LayoutContent>{children}</LayoutContent>
        </LayoutProvider>
    );
}
