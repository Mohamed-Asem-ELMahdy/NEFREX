import React, { useRef, useEffect } from "react";
import { MoreVertical } from "lucide-react";
import { useToggle } from "@/hooks/useToggle";
import { KPIResponse } from "@/types/KPI";
import { Status } from "@/types/enums";

export type MenuItem = {
    label: string;
    icon?: React.ReactNode;
    status?: Status[];
    onClick: () => void | Promise<void> | KPIResponse | Promise<KPIResponse>;
    className?: string;
    dividerLine?: boolean;
};

export type CardShellProps = {
    menuItems?: MenuItem[];
    className?: string;
    children: (menu: React.ReactNode) => React.ReactNode;
};

/**
 * Shared card wrapper handling: styling, hover effects, menu state, and click-outside.
 * Each card owns its own layout via the render-prop `children(menu)`.
 *
 * @example
 * <CardShell menuItems={items} className="h-full">
 *     {(menu) => (
 *         <>
 *             <div className="p-4 flex justify-between">{badge}{menu}</div>
 *             <div className="p-4">{title}{content}</div>
 *         </>
 *     )}
 * </CardShell>
 */
export default function CardShell({ menuItems, className = "", children }: CardShellProps) {
    const menuRef = useRef<HTMLDivElement>(null);
    const editMenu = useToggle();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                editMenu.close();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [editMenu.isOpen, editMenu]);

    const menu =
        menuItems && menuItems.length > 0 ? (
            <div className="relative">
                <button
                    onClick={editMenu.toggle}
                    className={`transition-colors ${editMenu.isOpen ? "text-gray-900" : "text-gray-400 hover:text-gray-700"}`}
                >
                    <MoreVertical size={18} />
                </button>

                {editMenu.isOpen && (
                    <div className="absolute end-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-gray-100 z-50 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100 origin-top-right">
                        {menuItems.map((item, index) => (
                            <React.Fragment key={item.label || index}>
                                {item.dividerLine && <div className="h-[1px] bg-gray-200 my-1" />}
                                <button
                                    onClick={() => {
                                        item.onClick();
                                        editMenu.close();
                                    }}
                                    className={`w-full flex items-center gap-2 px-4 py-2.5 text-xs transition-colors hover:bg-gray-100 ${item.className || "text-gray-700"}`}
                                >
                                    {item.icon}
                                    <span>{item.label}</span>
                                </button>
                            </React.Fragment>
                        ))}
                    </div>
                )}
            </div>
        ) : null;

    return (
        <div
            ref={menuRef}
            className={`group bg-white rounded-2xl ring ring-brand-border flex flex-col transition-all duration-300 ease-out shadow-sm hover:shadow-xl hover:-translate-y-2 border-t-3 border-t-transparent hover:border-t-primary-500 dark:shadow-none overflow-hidden ${className}`}
        >
            {children(menu)}
        </div>
    );
}
