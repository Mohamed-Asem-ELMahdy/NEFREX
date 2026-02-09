import React from 'react';

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const SIZES = {
    m: "w-[18px] h-[18px]",
    s: "w-[14px] h-[14px]",
};
const INNER_SIZES = {
    m: "w-[12px] h-[12px]",
    s: "w-[10px] h-[10px]",
};
const SHAPES = {
    rectangle: "rounded-[2px]",
    circle:    "rounded-full",
};
const INNER_SHAPES = {
    rectangle: "rounded-[1px]",
    circle:    "rounded-full",
};
const STATES = "border-neutral-200 group-hover:bg-primary-50 peer-checked:border-primary-500";
const BOX_BASE = "flex items-center justify-center border transition-all duration-300 ease-out bg-white shrink-0";
const INNER_BASE = "transition-all duration-300 ease-out transform";

export default function RadioButton({
    size      = "m",                  //{ m, s }
    shape     = "rectangle",          //{ rectangle, circle }
    disabled  = false,                //{ true, false }
    className = "",                   //{ Allow extra classes override }
    value,                            //{ the value of this RadioButton }
    selected,                         //{ the currently selected value in the group }
    onClick,                          //{ function to call when RadioButton is clicked }
    children,                         //{ the text or inner content } 
}) {

    // 2. DERIVED VALUES (Calculated every render)
    const isChecked = selected === value;
    const labelClasses = `group relative inline-flex items-center gap-[5px] ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`;
    const stateClasses = disabled 
        ? "border-neutral-300 bg-neutral-50 cursor-not-allowed" 
        : STATES;
    const innerColorClass = !isChecked 
        ? "bg-transparent scale-50 opacity-0" 
        : disabled 
            ? "bg-neutral-300 scale-100 opacity-100" 
            : "bg-primary-400 group-hover:bg-primary-500 scale-100 opacity-100";

    return (
        <label className={labelClasses}>
            <input 
                type="checkbox" 
                className="peer sr-only" // Visually hidden but accessible
                disabled={disabled} 
                checked={isChecked} 
                onChange={onClick ? (e) => onClick(e) : undefined}
                value={value}
            />
            
            {/* Visual Box (Outer) */}
            <div className={`${BOX_BASE} ${SIZES[size]} ${SHAPES[shape]} ${stateClasses}`}>
                {/* Visual Indicator (Inner) */}
                <div className={`${INNER_BASE} ${INNER_SIZES[size]} ${INNER_SHAPES[shape]} ${innerColorClass}`}></div>
            </div>
            
            {/* Label Text */}
            {children && (
                <div className={`select-none text-[14px] leading-none ${disabled ? 'text-neutral-300' : 'text-neutral-900'}`}>
                    {children}
                </div>
            )}
        </label>
    );
}