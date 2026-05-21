import { useState, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface CollapsibleSectionProps {
    title: ReactNode;
    countText?: ReactNode;
    icon?: ReactNode;
    headerRight?: ReactNode;
    children: ReactNode;
    defaultCollapsed?: boolean;
    className?: string;
    storageKey?: string;
}

export default function CollapsibleSection({
    title,
    countText,
    icon,
    headerRight,
    children,
    defaultCollapsed = false,
    className = "",
    storageKey,
}: CollapsibleSectionProps) {
    const [isCollapsed, setIsCollapsed] = useState(() => {
        if (storageKey) {
            const saved = localStorage.getItem(`collapse_${storageKey}`);
            if (saved !== null) return saved === "true";
        }
        return defaultCollapsed;
    });

    const handleToggle = () => {
        const nextState = !isCollapsed;
        setIsCollapsed(nextState);
        if (storageKey) {
            localStorage.setItem(`collapse_${storageKey}`, String(nextState));
        }
    };

    return (
        <div
            className={`border border-brand-border rounded-[2.5rem] bg-brand-wrapper/50 p-4 md:p-6 shadow-sm transition-all duration-300 ${className}`}
        >
            <div
                className={`flex justify-between items-center cursor-pointer group select-none ${
                    !isCollapsed ? "mb-6" : "mb-0"
                }`}
                onClick={handleToggle}
            >
                <div className="flex items-center gap-3">
                    <div className="w-1.5 h-8 bg-primary-500 rounded-full"></div>
                    {icon}
                    <h2 className="text-xl font-bold ltr:order-1 text-gray-800 group-hover:text-primary-500 transition-colors">
                        {title}
                    </h2>
                    {countText !== undefined && (
                        <span className="mr-3 text-sm font-normal ltr:order-2 text-gray-500 group-hover:text-gray-600">
                            ({countText})
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-4">
                    {headerRight}
                    <ChevronDown
                        size={24}
                        className={`transition-all duration-500 ease-out hover:scale-110 hover:text-primary-500 ${
                            isCollapsed ? "text-gray-400 rotate-0" : "text-primary-500 rotate-180"
                        }`}
                    />
                </div>
            </div>

            {!isCollapsed && (
                <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                    {children}
                </div>
            )}
        </div>
    );
}
