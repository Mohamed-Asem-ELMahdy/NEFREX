import React from "react";

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const SIZES = {
    m: "w-[18px] h-[18px]",
    s: "w-[14px] h-[14px]",
};
const INNER_SIZES = {
    m: "w-[11px] h-[10px]",
    s: "w-[9px] h-[8px]",
};
const SHAPES = {
    rectangle: "rounded-[2px]",
    circle: "rounded-full",
};
const INNER_SHAPES = {
    rectangle: "rounded-[1px]",
    circle: "rounded-full",
};
const STATES =
    "border-brand-input-border group-hover:bg-gray-300 group-hover:peer-checked:bg-transparent peer-checked:border-primary-500";
const BOX_BASE =
    "flex items-center justify-center border box-border transition-all duration-300 ease-out bg-transparent shrink-0";
const INNER_BASE = "transition-all duration-300 ease-out transform";

export default function RadioButton({
    size = "m", //{ m, s }
    shape = "rectangle", //{ rectangle, circle }
    disabled = false, //{ true, false }
    className = "", //{ Allow extra classes override }
    value, //{ the value of this RadioButton }
    selected, //{ the currently selected value in the group }
    onClick, //{ function to call when RadioButton is clicked }
    children, //{ the text or inner content }
}) {
    // 2. DERIVED VALUES (Calculated every render)
    const isChecked = selected === value;
    const labelClasses = `group relative inline-flex items-center gap-[5px] ${disabled ? "" : "cursor-pointer"} ${className}`;
    const stateClasses = disabled ? "border-slate-500 bg-transparent text-slate-500" : STATES;
    const innerColorClass = !isChecked
        ? "bg-transparent scale-50 opacity-0"
        : disabled
          ? "bg-slate-500 scale-100 opacity-100"
          : "bg-primary-500 group-hover:bg-primary-400 scale-100 opacity-100";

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
                <div
                    className={`${INNER_BASE} ${INNER_SIZES[size]} ${INNER_SHAPES[shape]} ${innerColorClass}`}
                ></div>
            </div>

            {/* Label Text */}
            {children && (
                <div
                    className={`select-none text-[14px] leading-none ${disabled ? "text-neutral-300" : "text-neutral-900"}`}
                >
                    {children}
                </div>
            )}
        </label>
    );
}
