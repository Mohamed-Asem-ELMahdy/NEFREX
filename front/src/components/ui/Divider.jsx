import React from 'react';

export default function Divider({
    variant = "1",  // { 1, 2, 3, 4, 5, 6 }
    className = ""
}) {
    
    // 1. Base Styles
    const baseClasses = "w-full border-solid";

    // 2. Variant Config (Mapping your CSS rules)
    const variants = {
        // 0.5px borders
        "1": "border-neutral-200 border-[0.5px]",
        "2": "border-neutral-300 border-[0.5px]",
        "3": "border-neutral-400 border-[0.5px]",
        
        // 1px borders
        "4": "border-neutral-200 border-[1px]",
        "5": "border-neutral-300 border-[1px]",
        "6": "border-neutral-400 border-[1px]",
    };

    // Fallback to variant "1" if an invalid prop is passed
    const variantClasses = variants[variant] || variants["1"];

    return (
        <div className={`${baseClasses} ${variantClasses} ${className}`}></div>
    );
}