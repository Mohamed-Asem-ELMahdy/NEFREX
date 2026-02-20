import React from "react";
import { Check } from "lucide-react";

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const SIZES = {
    m: "w-[18px] h-[18px]",
    s: "w-[14px] h-[14px]",
};
const SHAPES = {
    rectangle: "rounded-[2px]",
    circle: "rounded-full",
};
const STATES = `bg-transparent
                group-hover:bg-gray-300                 border-brand-input-border
                peer-checked:bg-primary-500             peer-checked:border-primary-500 
                group-hover:peer-checked:bg-primary-400 group-hover:peer-checked:border-primary-400 
                peer-disabled:bg-neutral-disabled       peer-disabled:border-neutral-200`;
const BOX_BASE =
    "flex items-center justify-center border box-border transition-all duration-300 ease-out shrink-0 flex-none";

export default function Checkbox({
    size = "m", // { m, s }
    shape = "rectangle", // { rectangle, circle }
    disabled = false, // { true, false }
    className = "", // { Allow extra classes override }
    value, // { the value of this checkbox }
    selected, // { the currently selected value in the group (or boolean if standalone) }
    onClick, // { function to call when checkbox is clicked }
    children, // { the text or inner content }
}) {
    // 2. DERIVED VALUES (Calculated every render)
    const isChecked = selected === value;
    const labelClasses = `group relative inline-flex items-center gap-[5px] ${disabled ? "cursor-not-allowed" : "cursor-pointer"} ${className}`;
    const iconClasses = `transition-all duration-300 transform ${isChecked ? "scale-100 opacity-100" : "scale-50 opacity-0"} ${disabled && isChecked ? "text-neutral-400" : "text-white"}`;

    return (
        <label className={labelClasses}>
            <input
                type="checkbox"
                className="peer sr-only" // Hidden visually but accessible
                disabled={disabled}
                checked={isChecked}
                onChange={(e) => {
                    if (disabled) return;
                    if (onClick) onClick(e);
                }}
            />

            {/* The Visual Box */}
            <div className={`${BOX_BASE} ${SIZES[size]} ${SHAPES[shape]} ${STATES}`}>
                <Check strokeWidth={4} className={`w-[75%] h-[75%] ${iconClasses}`} />
            </div>

            {/* Label Text */}
            {children && (
                <div
                    className={`select-none leading-none ${disabled ? "text-neutral-400" : "text-neutral-900"}`}
                >
                    {children}
                </div>
            )}
        </label>
    );
}
