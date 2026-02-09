import React from 'react';

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const SIZES = {
    default: {
        l:  "px-7      py-3.5   text-[15px] leading-5      icon-xl",
        m:  "px-5      py-2.5   text-[15px] leading-5      icon-l",
        s:  "px-[18px] py-[9px] text-[13px] leading-4      icon-m",
        xs: "px-3      py-[5px] text-[12px] leading-[15px] icon-s",
    },
    icon: {
        l:  "p-2.5 text-xl",
        m:  "p-2 text-lg",
        s:  "p-1 text-sm",
    },
    fab: {
        xl: "p-4      text-2xl",
        l:  "p-[13px] text-2xl",
        m:  "p-2      text-2xl",
        s:  "p-[7px]  text-xl",
        xs: "p-[3px]  text-sm",
    }
};
const SHAPES = {
    rectangle: "rounded-none",
    circle:    "rounded-full",
    radius:    "rounded", 
};
const FAB_RADIUS = {
    xl: "rounded-2xl",
    l:  "rounded-2xl",
    m:  "rounded-xl",
    s:  "rounded-lg",
    xs: "rounded-lg"
};
const INPUT_BASE_STYLE = "flex items-center justify-center transition-all duration-300 ease-out outline-none cursor-pointer font-medium font-sans gap-2";
const VARIANTS = {
    primary:   "bg-primary-500 text-white hover:bg-primary-400 focus:bg-primary-300 focus:shadow-[0_0_16px_rgba(0,0,0,0.2)] disabled:bg-neutral-300",
    secondary: "bg-transparent border border-neutral-200 text-neutral-900 hover:text-primary-500 focus:text-primary-500 focus:border-primary-500 focus:shadow-[0_0_16px_rgba(0,0,0,0.2)] disabled:text-neutral-300 disabled:border-neutral-300",
    tertiary:  "bg-transparent text-neutral-500 hover:text-neutral-900 focus:text-primary-500 disabled:text-neutral-300",
    tertiary2: "bg-sand text-neutral-500 hover:text-neutral-900 focus:text-neutral-900 disabled:text-neutral-300",
    link:      "bg-transparent text-primary-500 hover:bg-primary-50 focus:bg-primary-50 focus:text-primary-400 disabled:text-neutral-300 disabled:hover:bg-transparent",
    fill:      "bg-primary-500 text-white shadow-[4px_4px_23px_rgba(0,0,0,0.25)] hover:bg-primary-400 focus:bg-primary-300 disabled:bg-neutral-300 disabled:shadow-none",
    outline:   "bg-transparent border border-neutral-200 text-neutral-900 hover:text-primary-500 hover:bg-white hover:shadow-[0_0_20px_rgba(0,0,0,0.12)] focus:bg-primary-50 disabled:text-neutral-300 disabled:shadow-none",
};

export default function Button({
    mode      = "default",        // { default, icon, fab }
    variant   = "primary",        // { primary, secondary, tertiary, tertiary2, link, fill, outline }
    size      = "l",              // { xl, l, m, s, xs }
    shape     = "rectangle",      // { rectangle, radius, circle }
    disabled  = false,            // { true, false }
    icon_pos  = "center",         // { center, left, right }
    type      = "button",         // { button, submit, reset }
    className = "",               // { Allow extra classes override }
    icon:       Icon,             // { Renaming prop to capitalize for component usage }
    onClick,                      // { function to call when button is clicked }
    children,                     // { The text or inner content }
}) {

    // 2. DERIVED VALUES (Calculated every render)
    const hasText      = Boolean(children);
    const sizeClass    = SIZES[mode]?.[size] || SIZES.default.l;
    const variantClass = VARIANTS[variant]   || VARIANTS.primary;
    const shapeClass = shape !== 'radius'
        ? (SHAPES[shape] || SHAPES.rectangle) 
        : mode === 'fab' 
            ? (FAB_RADIUS[size] || SHAPES.radius) 
            : SHAPES.radius;

    return (
        <button 
            type={type}
            className={`${INPUT_BASE_STYLE} ${sizeClass} ${shapeClass} ${variantClass} ${className}`}
            disabled={disabled}
            onClick={onClick}
        >
            {/* Center Icon (No Text) */}
            {!hasText && Icon && icon_pos === "center" && <Icon className="w-[1.5em] h-[1.5em]" />}

            {/* Left Icon */}
            {Icon && icon_pos === "left" && <Icon className="w-[1.5em] h-[1.5em]" />}
            
            {/* Text Content */}
            {hasText && <span>{children}</span>}

            {/* Right Icon */}
            {Icon && icon_pos === "right" && <Icon className="w-[1.5em] h-[1.5em]" />}
        </button>
    );
}