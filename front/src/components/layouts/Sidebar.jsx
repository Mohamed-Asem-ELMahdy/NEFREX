import {
    Home,
    Bell,
    List,
    Layers,
    LineChart,
    Ruler,
    FileText,
    ClipboardList,
    Users,
    Database,
    Settings,
    LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useLayout } from "../../context/LayoutContext";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import logo from "/Nefrex_Logo.png";
import icon from "/icon.svg";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const SIDEBAR_SECTIONS = [
    {
        title: null,
        items: [
            { icon: Home, label: "الصفحة الرئيسية", id: "home", path: "/dashboard" },
            {
                icon: Bell,
                label: "الإشعارات",
                id: "notifications",
                badge: 5,
                path: "/notifications",
            },
        ],
    },
    {
        title: "الهيكلية",
        items: [
            { icon: List, label: "المعايير", id: "criteria", path: "/criteria" },
            { icon: Layers, label: "القدرات", id: "capabilities", path: "/capabilities" },
            { icon: LineChart, label: "مؤشرات الأداء", id: "kpis", path: "/kpis" },
        ],
    },
    {
        title: "التشغيل",
        items: [
            { icon: Ruler, label: "القياسات", id: "measurements", path: "/measurements" },
            { icon: FileText, label: "الأدلة", id: "evidence", path: "/evidence" },
            { icon: ClipboardList, label: "المهام وسير العمل", id: "workflow", path: "/workflow" },
        ],
    },
    {
        title: "الإدارة",
        items: [
            { icon: Users, label: "المستخدمين", id: "users", path: "/users" },
            { icon: Database, label: "الوحدات التنظيمية", id: "org_units", path: "/org-units" },
        ],
    },
];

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
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 w-full items-center justify-center rounded-full bg-brand-danger text-[10px] font-bold text-[#fff] border border-white">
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

export default function Sidebar() {
    const { collapsed, isMobile, showMobileSidebar, setShowMobileSidebar } = useLayout();
    const isRtl = document.documentElement.dir === "rtl";

    const sidebarClasses = cn(
        "fixed inset-y-0 start-0 z-40 flex flex-col bg-brand-sidebar border-e border-brand-border transition-[width,transform,margin,padding,opacity] duration-300 duration-300 ease-out shadow-[4px_0_24px_rgba(0,0,0,0.02)]",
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
                <div className="h-16 flex items-center justify-center border-b border-brand-border/50 relative overflow-hidden p-4">
                    <div
                        className={`transition-all duration-300 ease-out ${
                            collapsed
                                ? "opacity-0 -translate-x-4 scale-50 pointer-events-none"
                                : "opacity-100 translate-x-0 scale-100"
                        }`}
                    >
                        <img src={logo} className="xl:w-40" alt="Logo" />
                    </div>
                    <div
                        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
                            collapsed
                                ? "opacity-100 scale-70"
                                : "opacity-0 scale-50 pointer-events-none"
                        }`}
                    >
                        <img src={icon} className="xl:w-10" alt="Icon" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto py-4 px-3">
                    {SIDEBAR_SECTIONS.map((section, idx) => (
                        <div key={idx} className="mb-2">
                            {/* 1. The Section Header Wrapper (Fixed Height to keep icons in place) */}
                            {section.title && (
                                <div className="relative h-8 flex items-center px-3">
                                    {/* 2. The Text Label (Expanded Mode) */}
                                    <h3
                                        className={cn(
                                            "text-xs font-bold mb-3 text-slate-400 uppercase tracking-wider select-none transition-all duration-300 ease-out",
                                            collapsed
                                                ? "opacity-0 -translate-x-2 pointer-events-none"
                                                : "opacity-100 translate-x-0"
                                        )}
                                    >
                                        {section.title}
                                    </h3>

                                    {/* 3. The Line (Collapsed Mode) */}
                                    <div
                                        className={cn(
                                            "absolute inset-x-4 mb-3 border-t border-slate-400 transition-all duration-300 ease-out",
                                            collapsed
                                                ? "opacity-100 scale-x-100"
                                                : "opacity-0   scale-x-0 pointer-events-none"
                                        )}
                                    />
                                </div>
                            )}

                            <div className="space-y-0.4">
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

                <div className="p-3 border-t border-brand-border bg-brand-wrapper/40">
                    <div className="space-y-1">
                        <SidebarItem
                            item={{ icon: Settings, label: "الإعدادات", path: "/settings" }}
                            collapsed={collapsed}
                            onClick={() => isMobile && setShowMobileSidebar(false)}
                        />

                        <SidebarItem
                            item={{ icon: LogOut, label: "تسجيل الخروج", path: "/logout" }}
                            collapsed={collapsed}
                            isDanger={true}
                            onClick={() => {
                                console.log("Logout Clicked");
                            }}
                        />
                    </div>
                    <div className="mt-1 flex justify-center items-center text-[10px] text-slate-400 font-medium select-none">
                        {/* The Numbers - Sit right next to the div above */}
                        <span>1.0.0</span>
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
                                Version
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
                    </div>
                </div>
            </aside>
        </>
    );
}
