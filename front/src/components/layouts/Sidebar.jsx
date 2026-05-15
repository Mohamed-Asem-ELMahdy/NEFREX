import {
    Home,
    Bell,
    List,
    Layers,
    LineChart,
    Ruler,
    NotebookText,
    FileText,
    ClipboardList,
    FileBox,
    FileCog,
    FileChartColumn,
    Users,
    Info,
    Database,
    Settings,
    LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useLayout } from "../../context/LayoutContext";
import { useTranslation } from "react-i18next";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import logo from "/Nefrex_Logo.png";
import icon from "/icon.svg";
import { useLogout } from "@/hooks/useAuth";
import { useLogoutCommand } from "@/commands/authCommands";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const SidebarItem = ({ item, collapsed, onClick, isDanger }) => {
    return (
        <NavLink
            to={item.path}
            title={item.label}
            onClick={onClick}
            className={({ isActive }) =>
                cn(
                    "group flex items-center w-full px-4 py-2.5 mb-1 rounded-md transition-all duration-200 ease-out cursor-pointer overflow-hidden",
                    isActive
                        ? "bg-brand-accent-light text-brand-accent font-semibold"
                        : isDanger
                          ? "text-brand-danger hover:bg-red-50"
                          : "text-brand-text-muted hover:bg-slate-100 hover:text-brand-text-main"
                )
            }
        >
            <div className="relative flex-shrink-0">
                <item.icon size={20} className="shrink-0" />
                {item.badge && (
                    <span className="absolute -top-1.5 -end-1.5 flex h-4 w-full items-center justify-center rounded-full bg-brand-danger text-[10px] font-bold text-[#fff] border border-white">
                        {item.badge}
                    </span>
                )}
            </div>

            <span
                className={cn(
                    "ms-3 text-sm truncate transition-all duration-300 ease-out select-none",
                    collapsed
                        ? "opacity-0 max-w-0 translate-x-4 pointer-events-none"
                        : "opacity-100 max-w-[200px] translate-x-0"
                )}
            >
                {item.label}
            </span>
        </NavLink>
    );
};

export default function Sidebar({ className }) {
    const { collapsed, isMobile, showMobileSidebar, setShowMobileSidebar } = useLayout();
    const { t: _ } = useTranslation();
    const logoutMutation = useLogout();
    const { execute: handleLogout } = useLogoutCommand(logoutMutation);
    const isRtl = document.documentElement.dir === "rtl";

    const SIDEBAR_SECTIONS = [
        {
            title: null,
            items: [
                { icon: Home, label: _("home"), id: "home", path: "/dashboard" },
                {
                    icon: Bell,
                    label: _("notifications"),
                    id: "notifications",
                    badge: 5,
                    path: "/notifications",
                },
            ],
        },
        {
            title: _("structure"),
            items: [
                { icon: List, label: _("criteria"), id: "criteria", path: "/criteria" },
                {
                    icon: Layers,
                    label: _("capabilities"),
                    id: "capabilities",
                    path: "/capabilities",
                },
                { icon: LineChart, label: _("kpis"), id: "kpis", path: "/kpis" },
            ],
        },
        {
            title: _("operation"),
            items: [
                {
                    icon: Ruler,
                    label: _("measurements"),
                    id: "measurements",
                    path: "/measurements",
                },
                {
                    icon: NotebookText,
                    label: _("observations"),
                    id: "observations",
                    path: "/observations",
                },
                { icon: FileText, label: _("evidence"), id: "evidence", path: "/evidence" },
                { icon: ClipboardList, label: _("workflow"), id: "workflow", path: "/workflow" },
            ],
        },
        {
            title: _("intelligent_institutional_enablement"),
            items: [
                { icon: FileBox, label: _("request_hub"), id: "request_hub", path: "/request-hub" },
                { icon: FileCog, label: _("mechanisms"), id: "mechanisms", path: "/mechanisms" },
                { icon: FileChartColumn, label: _("reports"), id: "reports", path: "/reports" },
            ],
        },
        {
            title: _("administration"),
            items: [
                { icon: Users, label: _("users"), id: "users", path: "/users" },
                { icon: Database, label: _("org_units"), id: "org_units", path: "/org-units" },
            ],
        },
        {
            title: _("support"),
            items: [{ icon: Info, label: _("about"), id: "about", path: "/about" }],
        },
    ];

    const sidebarClasses = cn(
        "fixed inset-y-0 start-0 z-40 flex flex-col bg-brand-sidebar border-e border-neutral-300 transition-[width,transform,margin,padding,opacity] duration-300 duration-300 ease-out shadow-[4px_0_24px_rgba(0,0,0,0.02)]",
        className,
        isMobile
            ? showMobileSidebar
                ? "translate-x-0 w-64"
                : (isRtl ? "translate-x-full" : "-translate-x-full") + " w-64" // Slide left for LTR, right for RTL
            : collapsed
              ? "w-20"
              : "w-64"
    );

    return (
        <>
            {isMobile && showMobileSidebar && (
                <div
                    className={cn(
                        "fixed inset-0 z-30 backdrop-blur-sm transition-all duration-300 ease-out",
                        showMobileSidebar ? "opacity-100 visible" : "opacity-0 invisible"
                    )}
                    onClick={() => setShowMobileSidebar(false)}
                />
            )}

            <aside className={sidebarClasses}>
                <div className="h-16 flex items-center justify-center border-b border-neutral-300/50 relative overflow-hidden p-4">
                    <div
                        className={`transition-all duration-300 ease-out ${
                            collapsed
                                ? "opacity-0 -translate-x-4 scale-50 pointer-events-none"
                                : "opacity-100 translate-x-0 scale-100"
                        }`}
                    >
                        <img src={logo} className="lg:w-20 xl:w-35 2xl:w-46" alt="Logo" />
                    </div>
                    <div
                        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
                            collapsed
                                ? "opacity-100 scale-70"
                                : "opacity-0 scale-50 pointer-events-none"
                        }`}
                    >
                        <img src={icon} className="lg:w-20 xl:w-28 2xl:w-36" alt="Icon" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto overflow-x-hidden py-0.5 px-3">
                    {SIDEBAR_SECTIONS.map((section, idx) => (
                        <div key={idx} className="mb-1">
                            {/* 1. The Section Header Wrapper (Fixed Height to keep icons in place) */}
                            {section.title && (
                                <div className="relative h-8 flex items-center px-3">
                                    {/* 2. The Text Label (Expanded Mode) */}
                                    <h3
                                        className={cn(
                                            "text-xs font-bold mb-1 text-slate-400 uppercase tracking-wider select-none transition-all duration-300 ease-out whitespace-nowrap overflow-hidden",
                                            collapsed
                                                ? "opacity-0 max-w-0 -translate-x-2 pointer-events-none"
                                                : "opacity-100 max-w-[200px] translate-x-0"
                                        )}
                                    >
                                        {section.title}
                                    </h3>

                                    {/* 3. The Line (Collapsed Mode) */}
                                    <div
                                        className={cn(
                                            "absolute inset-x-4 mb-0.5 border-t border-slate-400 transition-all duration-300 ease-out",
                                            collapsed
                                                ? "opacity-100 scale-x-100"
                                                : "opacity-0 scale-x-0 pointer-events-none"
                                        )}
                                    />
                                </div>
                            )}

                            <div className="space-y-0.3">
                                {section.items.map((item) => (
                                    <SidebarItem
                                        key={item.id}
                                        item={item}
                                        collapsed={collapsed}
                                        onClick={() => isMobile && setShowMobileSidebar(false)}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-3 border-t border-neutral-300 bg-brand-wrapper/40">
                    <div className="space-y-1">
                        <SidebarItem
                            item={{ icon: Settings, label: _("settings"), path: "/settings" }}
                            collapsed={collapsed}
                            onClick={() => isMobile && setShowMobileSidebar(false)}
                        />

                        <SidebarItem
                            item={{ icon: LogOut, label: _("logout"), path: "#", id: "logout" }}
                            collapsed={collapsed}
                            isDanger={true}
                            onClick={(e) => {
                                e.preventDefault();
                                handleLogout();
                            }}
                        />
                    </div>
                    <div className="mt-1 flex justify-center items-center text-[10px] text-slate-400 font-medium select-none">
                        {/* Container for the changing text */}
                        <div
                            className={cn(
                                "relative h-4 transition-all duration-300 ease-out overflow-hidden flex items-center justify-end",
                                collapsed ? "w-[8px]" : "w-[42px]"
                            )}
                        >
                            <span
                                className={cn(
                                    "absolute right-0.5 transition-all duration-300 ease-out whitespace-nowrap",
                                    collapsed
                                        ? "opacity-0   translate-x-2 pointer-events-none"
                                        : "opacity-100 translate-x-0"
                                )}
                            >
                                {_("version")}
                            </span>
                            <span
                                className={cn(
                                    "absolute right-0 transition-all duration-300 ease-out",
                                    collapsed
                                        ? "opacity-100 translate-x-0"
                                        : "opacity-0   translate-x-2 pointer-events-none"
                                )}
                            >
                                V
                            </span>
                        </div>
                        {/* The Numbers - Sit right next to the div above */}
                        <span>1.0.0</span>
                    </div>
                </div>
            </aside>
        </>
    );
}
