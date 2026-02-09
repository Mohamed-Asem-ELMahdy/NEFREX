import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react'; // Standard replacement for custom icons

export default function DropdownMenu({
    size          = "l",               //{ l, m, s }
    style         = "default",         //{ default -> normal row, red -> logout }
    label         = "",                //{ What the user sees in the dropdown }
    disabled      = false,             //{ true, false }
    notifications = 0,                 //{ number of notifications }
    className     = "",                //{ Allow extra classes override }
    icon:         Icon,                //{ give it icon name } 
    value,                             //{ What your code uses internally when the user selects it }
    selected,                          //{ the selected value }
    onClick,                           //{ function to call when DropdownMenu is clicked }
    children,                          //{ The nested menu items inside this menu item }
}) {
    const [open, setOpen] = useState(false);
    const hasChildren = Boolean(children);
    const isActive = selected === value;

    // 1. Base Container Styles
    const baseStyles = "w-full flex items-center justify-between rounded transition-all duration-300 ease-out outline-none font-sans font-medium text-[13px] group";
    
    // 2. Size Config
    const sizes = {
        l: "h-10 px-3 py-2.5",
        m: "h-[34px] px-3 py-[7px]",
        s: "h-[30px] px-3 py-1",
    }[size];

    // 3. Icon Size Config
    const iconSizes = {
        l: "w-[18px] h-[18px]",
        m: "w-[18px] h-[18px]",
        s: "w-[16px] h-[16px]",
    }[size];

    // 4. Color Variants (Handling default vs red, active vs inactive, hover vs disabled)
    let colorStyles = "";
    
    if (disabled) {
        colorStyles = "bg-white text-neutral-300 cursor-not-allowed";
    } else if (style === "red") {
        // Red Variant (Logout, etc.)
        colorStyles = isActive 
            ? "bg-red-50 text-red-600" 
            : "bg-white text-red-500 hover:bg-red-50 hover:text-red-600 cursor-pointer";
    } else {
        // Default Variant
        colorStyles = isActive 
            ? "bg-primary-50 text-primary-500" 
            : "bg-white text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 cursor-pointer";
    }

    // 5. Notification Badge Styles
    let badgeStyles = "text-[10px] px-[5px] py-[3px] rounded-full leading-none transition-colors";
    
    if (disabled) {
        badgeStyles += " bg-neutral-100 text-neutral-300"; // Mapped from disabled vars
    } else if (isActive) {
        badgeStyles += " bg-neutral-200 text-primary-500";
    } else {
        badgeStyles += " bg-neutral-100 text-neutral-900 group-hover:bg-neutral-200"; // Added subtle hover effect
    }

    const handleClick = (e) => {
        // Prevent default form submission if inside a form
        e.preventDefault(); 
        
        if (disabled) return;

        if (onClick) onClick(value);
        if (hasChildren) setOpen((prev) => !prev);
    };

    return (
        <div className="w-full">
            <button 
                type="button"
                className={`${baseStyles} ${sizes} ${colorStyles} ${className}`}
                disabled={disabled} 
                onClick={handleClick} 
                role="menuitem"
                aria-expanded={hasChildren ? open : undefined}
            >
                {/* Left Side: Icon + Label */}
                <div className="flex items-center gap-2">
                    {Icon && <Icon className={iconSizes} />}
                    <span>{label}</span>
                </div>

                {/* Right Side: Notifications + Chevron */}
                <div className="flex items-center gap-2">
                    {notifications > 0 && (
                        <div className={badgeStyles}>
                            {notifications}
                        </div>
                    )}
                    
                    {/* Chevron: Rotate on open, fade out if no children */}
                    <ChevronDown 
                        className={`
                            transition-all duration-300 w-4 h-4
                            ${open ? "rotate-180" : "rotate-0"}
                            ${!hasChildren ? "opacity-0 pointer-events-none" : "opacity-100"}
                        `} 
                    />
                </div>
            </button>

            {/* Nested Items */}
            {hasChildren && open && (
                <div className="w-full animate-in fade-in slide-in-from-top-1 duration-200">
                    {children}
                </div>
            )}
        </div>
    );
}