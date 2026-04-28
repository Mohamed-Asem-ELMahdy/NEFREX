import React from "react";
import { useNavigate } from "react-router-dom";
import {
    Menu,
    LogOut,
    Settings,
    Bell,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    PanelLeftClose,
    PanelRightClose,
    User,
} from "lucide-react";
import { useLayout } from "../../context/LayoutContext";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../domain/LanguageSwitcher";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { useLogout } from "@/hooks/useAuth";
import { useLogoutCommand } from "@/commands/authCommands";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function Header({ className }) {
    const navigate = useNavigate();
    const { collapsed, setCollapsed, setShowMobileSidebar } = useLayout();
    const { t: _, i18n } = useTranslation();
    const { user } = useAuth();
    const logoutMutation = useLogout();
    const { execute: handleLogout } = useLogoutCommand(logoutMutation);

    return (
        <header
            className={cn(
                "sticky top-0 z-30 h-16 px-6 flex items-center justify-between bg-brand-header border-b border-neutral-300 shadow-sm transition-[width,transform,margin,padding,opacity] duration-300 ease-out",
                className
            )}
        >
            {/* RIGHT SIDE (Start in RTL) */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => setShowMobileSidebar(true)}
                    className="lg:hidden p-2 text-slate-500 cursor-pointer"
                >
                    <Menu size={24} />
                </button>

                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="hidden lg:flex p-2 text-slate-400 hover:text-brand-accent hover:bg-slate-100 rounded-lg cursor-pointer outline-none"
                >
                    {collapsed ? (
                        i18n.language === "ar" ? (
                            <ChevronLeft size={20} />
                        ) : (
                            <ChevronRight size={20} />
                        )
                    ) : i18n.language === "en" ? (
                        <PanelLeftClose size={20} />
                    ) : (
                        <PanelRightClose size={20} />
                    )}
                </button>

                {/* <h1 className="text-lg font-bold text-brand-text-main hidden sm:block">
                    {_('dashboard')}
                </h1> */}
            </div>

            {/* LEFT SIDE (End in RTL) */}
            <div className="flex items-center gap-2 sm:gap-4">
                {/* User Profile Dropdown */}
                {user ? (
                    <button className="flex items-center gap-3 px-2 py-1 hover:bg-slate-100 rounded-lg group">
                        <div className="h-9 w-9 rounded-full bg-slate-100 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center">
                            {/* 6. Check if avatar exists, otherwise show icon */}
                            {user.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt={user.username}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <User
                                    size={20}
                                    className="text-brand-text-muted group-hover:text-brand-text-main"
                                />
                            )}
                        </div>
                        <div className="hidden md:flex flex-col items-end">
                            {/* 4. Display Dynamic Name */}
                            <span className="text-sm font-bold text-brand-text-muted group-hover:text-brand-text-main">
                                {user.username}
                            </span>
                            {/* 5. Display Dynamic Role */}
                            <span className="text-[10px] text-slate-400">admin</span>
                        </div>
                        <ChevronDown
                            size={14}
                            className="text-slate-400 hidden md:block cursor-pointer"
                        />
                    </button>
                ) : (
                    // Fallback if no user is logged in
                    <button className="text-sm font-medium text-brand-accent">{_("login")}</button>
                )}

                <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>

                {/* Action Icons */}
                <div className="flex items-center gap-1">
                    <button
                        title={_("notifications")}
                        className="p-2 text-slate-500 hover:text-brand-text-main hover:bg-slate-100 rounded-full relative cursor-pointer"
                        onClick={() => navigate("/notifications")}
                    >
                        <Bell size={20} />
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-danger border border-white"></span>
                    </button>
                    <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>
                    <button
                        title={_("settings")}
                        className="p-2 text-slate-500 hover:text-brand-text-main hover:bg-slate-100 rounded-full cursor-pointer"
                        onClick={() => navigate("/settings")}
                    >
                        <Settings size={20} />
                    </button>
                    <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>
                    <button
                        onClick={handleLogout} // 3. Wire up Logout
                        className="p-2 text-slate-500 hover:text-brand-text-main hover:bg-slate-100 rounded-full relative cursor-pointer"
                        title={_("logout")}
                    >
                        <LogOut size={20} className="text-brand-danger" />
                    </button>
                </div>
            </div>
        </header>
    );
}
