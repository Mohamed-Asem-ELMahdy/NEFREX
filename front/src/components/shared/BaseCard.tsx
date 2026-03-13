import React, { useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Status } from "@/types/enums";
import { statusConfig } from "@/components/shared/StatusConfig";
import { MoreVertical } from "lucide-react";
import { useToggle } from "@/hooks/useToggle";
import { KPIResponse } from "@/types/KPI";
/**
 * @description MenuItem is a type for the menu items in the cards
 * @example
 * const menuItem: MenuItem = {
 * label: "Edit",
 * icon: <EditIcon />,
 * onClick: () => console.log("Edit"),
 * };
 */
export type MenuItem = {
    label: string;
    icon?: React.ReactNode;
    status?: Status[];
    onClick: () => void | Promise<void> | KPIResponse | Promise<KPIResponse>;
    className?: string;
    dividerLine?: boolean;
};

/**
 * @description BaseCardProps is a type for the props of the BaseCard component
 */
export type BaseCardProps = {
    badgeText?: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    className?: string;
    status?: Status;
    menuItems?: MenuItem[];
    footer?: React.ReactNode;
    children?: React.ReactNode;
};

export default function BaseCard({
    badgeText,
    title,
    description,
    className = "",
    status,
    menuItems,
    footer,
    children,
}: BaseCardProps) {
    const menuRef = useRef<HTMLDivElement>(null);
    const editMenu = useToggle();
    const { t: _ } = useTranslation();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                editMenu.close();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [editMenu.isOpen, editMenu]);
    return (
        <div
            ref={menuRef}
            className={`group bg-white rounded-2xl ring ring-brand-border p-4 flex flex-col transition-all duration-300 ease-out shadow-sm hover:shadow-xl hover:-translate-y-2 border-t-3 border-t-transparent hover:border-t-primary-500 dark:shadow-none ${className}`}
        >
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    {/* Status Indicator */}
                    {status && statusConfig[status]}
                    {/* Badge / Code */}
                    {badgeText && (
                        <span className="text-[10px] font-mono uppercase tracking-widest leading-none py-1 text-gray-500 group-hover:text-primary-600 transition-colors">
                            {badgeText}
                        </span>
                    )}
                </div>

                {/* Actions Menu Container */}
                {menuItems && menuItems.length > 0 && (
                    <div className="relative">
                        <button
                            onClick={editMenu.toggle}
                            className={`transition-colors ${editMenu.isOpen ? "text-gray-900" : "text-gray-400 hover:text-gray-700"}`}
                        >
                            <MoreVertical size={18} />
                        </button>

                        {/* Menu Items*/}
                        {editMenu.isOpen && (
                            <div className="absolute end-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-gray-100 z-50 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100 origin-top-left">
                                {menuItems.map((item, index) => (
                                    <React.Fragment key={item.label || index}>
                                        {item.dividerLine && (
                                            <div className="h-[1px] bg-gray-200 my-1"></div>
                                        )}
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
                )}
            </div>

            {/* Content */}
            <div className="flex-grow text-start mb-4">
                <h3 className="text-lg font-bold mb-2 transition-colors duration-300 text-gray-800 group-hover:text-primary-600">
                    {title}
                </h3>
                {description && (
                    <p className="text-xs leading-relaxed break-words overflow-hidden text-gray-600 group-hover:text-primary-600">
                        {description}
                    </p>
                )}
                {!description && !children && (
                    <p className="text-xs leading-relaxed break-words overflow-hidden text-gray-600 group-hover:text-primary-600">
                        {_("no_description_available")}
                    </p>
                )}
                {children && (
                    <div className="mt-4 flex-grow flex flex-col justify-center">{children}</div>
                )}
            </div>

            {/* Footer */}
            {footer && (
                <>
                    {
                        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent w-full mb-4"></div>
                    }
                    {footer}
                </>
            )}
        </div>
    );
}
