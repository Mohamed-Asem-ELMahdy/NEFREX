import React from 'react';

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const VARIANT = {
    // We use border-t (top) only to ensure exactly 0.5px or 1px thickness
    "1": "border-t-neutral-200 border-t-[0.5px]",
    "2": "border-t-neutral-300 border-t-[0.5px]",
    "3": "border-t-neutral-400 border-t-[0.5px]",
    
    "4": "border-t-neutral-200 border-t-[1px]",
    "5": "border-t-neutral-300 border-t-[1px]",
    "6": "border-t-neutral-400 border-t-[1px]",
};
const BASE_CLASSES = "w-full h-0 border-solid";

export default function Divider({
    variant   = "1",              //{ 1, 2, 3, 4, 5, 6 }
    className = ""                //{ Allow extra classes override }
}) {

    // 2. DERIVED VALUES (Calculated every render)
    const variantClasses = VARIANT[variant] || VARIANT["1"];

    return (
        <div className={`${BASE_CLASSES} ${variantClasses} ${className}`}></div>
    );
}