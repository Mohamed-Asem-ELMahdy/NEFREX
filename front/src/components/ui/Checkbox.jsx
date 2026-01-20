import React from 'react';
import { Check } from 'lucide-react'; // Or use any icon library you prefer

export default function Checkbox({
    size = "m",               // { m, s }
    shape = "rectangle",      // { rectangle, circle }
    disabled = false,
    value,
    selected,                 // the currently selected value in the group (or boolean if standalone)
    onClick,
    children,
    className = ""
}) {
    // Determine if checked: Handle both "group selection" (value match) and "boolean" (true/false) usage
    const isChecked = selected === value || selected === true;

    // 1. Label Wrapper Styles
    const labelClasses = `
        group relative inline-flex items-center gap-[5px] 
        ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
        ${className}
    `;

    // 2. Box Base Styles
    const boxBase = "flex items-center justify-center border transition-all duration-300 ease-out";
    
    // 3. Size Config
    const sizeClasses = {
        m: "w-[18px] h-[18px] text-[14px]",
        s: "w-[14px] h-[14px] text-[10px]",
    }[size];

    // 4. Shape Config
    const shapeClasses = {
        rectangle: "rounded-[2px]",
        circle: "rounded-full",
    }[shape];

    // 5. State Styles (The complex part mapped from your CSS)
    const stateClasses = `
        /* Default: White bg, Neutral border */
        bg-white border-neutral-200 

        /* Hover (Unchecked): Light Blue Background */
        group-hover:bg-primary-50

        /* Checked State: Primary Blue Background & Border */
        peer-checked:bg-primary-500 peer-checked:border-primary-500

        /* Checked + Hover: Darker Blue */
        group-hover:peer-checked:bg-primary-600 group-hover:peer-checked:border-primary-600

        /* Disabled: Grey Background & Border */
        peer-disabled:bg-neutral-disabled peer-disabled:border-neutral-200
    `;

    // 6. Checkmark Icon Styles
    const iconClasses = `
        transition-colors duration-300 pointer-events-none
        ${isChecked ? 'text-white' : 'text-transparent'}
        ${disabled && isChecked ? 'text-neutral-400' : ''} 
    `;

    return (
        <label className={labelClasses}>
            <input 
                type="checkbox" 
                className="peer sr-only" // Hidden visually but accessible
                disabled={disabled} 
                checked={isChecked} 
                onChange={onClick ? (e) => onClick(e) : undefined} 
                // Using onChange avoids React warnings with 'checked', 
                // but if strictly using onClick as prop, you can keep onClick={onClick} and readOnly
            />
            
            {/* The Visual Box */}
            <div className={`${boxBase} ${sizeClasses} ${shapeClasses} ${stateClasses}`}>
                <Check 
                    strokeWidth={4} // Thicker stroke to match the "bold" look of a font checkmark
                    className={`w-[0.8em] h-[0.8em] ${iconClasses}`} 
                />
            </div>

            {/* Label Text */}
            {children && (
                <div className={`select-none ${disabled ? 'text-neutral-400' : 'text-neutral-900'}`}>
                    {children}
                </div>
            )}
        </label>
    );
}