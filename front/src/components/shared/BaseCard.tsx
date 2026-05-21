import React from "react";
import { useTranslation } from "react-i18next";
import { Status } from "@/types/enums";
import { statusConfig } from "@/components/shared/StatusConfig";
import CardShell from "./CardShell";

// Re-export MenuItem from CardShell so existing imports still work
export type { MenuItem } from "./CardShell";

/**
 * @description BaseCardProps is a type for the props of the BaseCard component
 */
export type BaseCardProps = {
    badgeText?: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    className?: string;
    status?: Status;
    menuItems?: import("./CardShell").MenuItem[];
    footer?: React.ReactNode;
    children?: React.ReactNode;
};

/**
 * Standard card layout built on CardShell.
 * For custom layouts (e.g. thumbnail cards), use CardShell directly.
 */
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
    const { t: _ } = useTranslation();

    return (
        <CardShell menuItems={menuItems} className={className}>
            {(menu) => (
                <div className="p-4 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                            {status && statusConfig[status]}
                            {badgeText && (
                                <span className="text-[10px] font-mono uppercase tracking-widest leading-none py-1 text-gray-500 group-hover:text-primary-600 transition-colors">
                                    {badgeText}
                                </span>
                            )}
                        </div>
                        {menu}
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
                            <div className="mt-4 flex-grow flex flex-col justify-center">
                                {children}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {footer && (
                        <>
                            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent w-full mb-4" />
                            {footer}
                        </>
                    )}
                </div>
            )}
        </CardShell>
    );
}
