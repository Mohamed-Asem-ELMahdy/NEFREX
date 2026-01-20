import React from 'react';

export default function RadioButton({
    size = "m",               // { m, s }
    shape = "rectangle",      // { rectangle, circle }
    disabled = false,
    value,
    selected,
    onClick,
    children,
    className = ""
}) {
    const isChecked = selected === value;

    // 1. Label Container Styles
    const labelClasses = `
        group relative inline-flex items-center gap-[5px] 
        ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
        ${className}
    `;

    // 2. Outer Box Styles (Border & Background)
    const boxBase = "flex items-center justify-center border transition-all duration-300 ease-out bg-white";
    
    // Size: Mapped from .rbtn-m (18px) and .rbtn-s (14px)
    const boxSizes = {
        m: "w-[18px] h-[18px]",
        s: "w-[14px] h-[14px]",
    }[size];

    // Shape: Mapped from .rbtn-rectangle (2px) and .rbtn-circle (100px)
    const boxShapes = {
        rectangle: "rounded-[2px]",
        circle: "rounded-full",
    }[shape];

    // Interaction Styles
    const boxStateClasses = `
        /* Default Border */
        border-neutral-200 
        
        /* Hover (Container) -> Change Box Background */
        group-hover:bg-primary-50

        /* Disabled State */
        ${disabled 
            ? 'border-neutral-300 bg-white group-hover:bg-white' 
            : ''
        }
    `;

    // 3. Inner Indicator Styles (The Dot/Square)
    const innerBase = "transition-colors duration-300 ease-out";
    
    // Inner Size: Mapped from css (12px for m, 10px for s)
    const innerSizes = {
        m: "w-[12px] h-[12px]",
        s: "w-[10px] h-[10px]",
    }[size];

    // Inner Shape: Mapped from css (1px for rect, full for circle)
    const innerShapes = {
        rectangle: "rounded-[1px]",
        circle: "rounded-full",
    }[shape];

    // Inner Color Logic
    // CSS: transparent by default. Checked = primary-400. Checked+Hover = primary-500.
    let innerColorClass = "bg-transparent"; 

    if (isChecked) {
        if (disabled) {
            innerColorClass = "bg-neutral-200"; // Mapped from neutral-disabled-color-1
        } else {
            innerColorClass = "bg-primary-400 group-hover:bg-primary-500";
        }
    }

    return (
        <label className={labelClasses}>
            <input 
                type="radio" 
                className="peer sr-only" // Visually hidden but accessible
                disabled={disabled} 
                checked={isChecked} 
                onChange={onClick ? (e) => onClick(e) : undefined}
                value={value}
            />

            {/* Visual Box (Outer) */}
            <div className={`${boxBase} ${boxSizes} ${boxShapes} ${boxStateClasses}`}>
                {/* Visual Indicator (Inner) */}
                <div className={`${innerBase} ${innerSizes} ${innerShapes} ${innerColorClass}`}></div>
            </div>

            {/* Label Text */}
            {children && (
                <div className={`select-none text-[14px] ${disabled ? 'text-neutral-300' : 'text-neutral-900'}`}>
                    {children}
                </div>
            )}
        </label>
    );
}