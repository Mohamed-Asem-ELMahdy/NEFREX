import React, { useState } from "react";
import { 
  Home, Bell, List, Layers, LineChart, Ruler, FileText, 
  ClipboardList, Users, Database, Settings, LogOut 
} from "lucide-react";
import { useLayout } from "../../context/LayoutContext";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import logo from "../../assets/Nefrex_Logo.png"
import icon from "../../assets/icon.svg"

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Navigation Data
const SIDEBAR_SECTIONS = [
  {
    title: null,
    items: [
      { icon: Home, label: "الصفحة الرئيسية", id: "home" },
      { icon: Bell, label: "الإشعارات", id: "notifications", badge: 4 },
    ]
  },
  {
    title: "الهيكلية",
    items: [
      { icon: List, label: "المعايير", id: "criteria" },
      { icon: Layers, label: "القدرات", id: "capabilities" },
      { icon: LineChart, label: "مؤشرات الأداء", id: "kpis" },
    ]
  },
  {
    title: "التشغيل",
    items: [
      { icon: Ruler, label: "القياسات", id: "measurements" },
      { icon: FileText, label: "الأدلة", id: "evidence" },
      { icon: ClipboardList, label: "المهام وسير العمل", id: "workflow" },
    ]
  },
  {
    title: "الإدارة",
    items: [
      { icon: Users, label: "المستخدمين", id: "users" },
      { icon: Database, label: "الوحدات التنظيمية", id: "org_units" },
    ]
  }
];

const SidebarItem = ({ item, isActive, collapsed }) => {
  return (
    <button
      className={cn(
        "group flex items-center w-full px-4 py-2.5 mb-1 rounded-lg transition-all duration-200 cursor-pointer",
        isActive 
          ? "bg-brand-accent-light text-brand-accent font-semibold" 
          : "text-brand-text-muted hover:bg-slate-50 hover:text-brand-text-main"
      )}
    >
      <div className="relative">
        <item.icon size={20} className="shrink-0" />
        {item.badge && !collapsed && (
          <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-100 text-[10px] font-bold text-red-500 border border-white">
            {item.badge}
          </span>
        )}
      </div>
      
      {!collapsed && (
        <span className="ms-3 text-sm truncate animate-in fade-in slide-in-from-start-2">
          {item.label}
        </span>
      )}
      
      {item.badge && collapsed && (
        <span className="absolute top-2 start-6 h-2 w-2 rounded-full bg-red-500 border border-white" />
      )}
    </button>
  );
};

export default function Sidebar() {
  const { collapsed, isMobile, showMobileSidebar, setShowMobileSidebar } = useLayout();
  const [activeId, setActiveId] = useState("home");

  const sidebarClasses = cn(
    "fixed inset-y-0 start-0 z-40 flex flex-col bg-brand-sidebar border-e border-brand-border transition-all duration-300 ease-in-out shadow-[4px_0_24px_rgba(0,0,0,0.02)]",
    isMobile 
      ? (showMobileSidebar ? "translate-x-0 w-64" : "translate-x-full w-64")
      : (collapsed ? "w-20" : "w-64")
  );

  return (
    <>
      {isMobile && showMobileSidebar && (
        <div 
          className="fixed inset-0 bg-slate-900/20 z-30 backdrop-blur-sm"
          onClick={() => setShowMobileSidebar(false)}
        />
      )}

      <aside className={sidebarClasses}>
        <div className="h-16 flex items-center justify-center border-b border-brand-border/50">
           {!collapsed ? (
             <div className="flex items-center gap-2 text-brand-accent font-bold text-xl">
               <img src={logo} className="xl:w-40">
               </img>
             </div>
           ) : (
             <img src={icon} className="xl:w-10"></img>
           )}
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3">
          {SIDEBAR_SECTIONS.map((section, idx) => (
            <div key={idx} className="mb-6">
              {section.title && !collapsed && (
                <h3 className="px-4 mb-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {section.title}
                </h3>
              )}
              {section.title && collapsed && <div className="my-2 border-t border-slate-100" />}
              
              <div className="space-y-0.5">
                {section.items.map((item) => (
                  <div key={item.id} onClick={() => setActiveId(item.id)}>
                    <SidebarItem item={item} collapsed={collapsed} isActive={activeId === item.id} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 border-t border-brand-border bg-slate-50/50">
          <div className="space-y-1">
             <SidebarItem item={{ icon: Settings, label: "الإعدادات" }} collapsed={collapsed} isActive={activeId === 'settings'} />
             <button className="group flex items-center w-full px-4 py-2.5 rounded-lg transition-colors text-brand-danger hover:bg-red-50 cursor-pointer">
                <LogOut size={20} className="shrink-0" />
                {!collapsed && <span className="ms-3 text-sm font-medium">تسجيل الخروج</span>}
             </button>
          </div>
          {!collapsed && (
            <div className="mt-4 text-center">
              <span className="text-[10px] text-slate-400">Version 1.0.0</span>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}