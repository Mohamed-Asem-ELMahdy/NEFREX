import React from "react";

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const SIZES = {
    default: {
        l: "px-7      py-3.5   text-[15px] leading-5      icon-xl",
        m: "px-5      py-2.5   text-[15px] leading-5      icon-l",
        s: "px-[18px] py-[9px] text-[13px] leading-4      icon-m",
        xs: "px-3      py-[5px] text-[12px] leading-[15px] icon-s",
    },
    icon: {
        l: "p-3 text-xl",
        m: "p-2 text-lg",
        s: "p-1 text-sm",
    },
    fab: {
        xl: "w-16 h-16 text-xl",
        l: "w-14 h-14 text-lg",
        m: "w-12 h-12 text-md",
        s: "w-8 h-8   text-md",
        xs: "w-6 h-6   text-sm",
    },
};
const SHAPES = {
    rectangle: "rounded-none",
    circle: "rounded-full",
    radius: "rounded",
};
const FAB_RADIUS = {
    xl: "rounded-2xl",
    l: "rounded-2xl",
    m: "rounded-xl",
    s: "rounded-lg",
    xs: "rounded-lg",
};
const INPUT_BASE_STYLE =
    "flex items-center justify-center transition-all duration-300 ease-out outline-none cursor-pointer font-medium font-sans gap-2 disabled:pointer-events-none";
const VARIANTS = {
    primary:
        "bg-primary-500 hover:bg-primary-400 focus:bg-primary-400 text-[#fff] focus:shadow-[0_0_16px_rgba(0,0,0,0.2)] disabled:bg-neutral-200/50 disabled:text-neutral-disabled",
    secondary:
        "bg-transparent text-neutral-900 hover:text-primary-500 focus:text-primary-500 border border-brand-border focus:border-primary-500 focus:shadow-[0_0_16px_rgba(0,0,0,0.2)] disabled:text-neutral-disabled disabled:border-neutral-200",
    tertiary:
        "bg-transparent hover:bg-neutral-100 focus:bg-primary-500 text-neutral-600 hover:text-neutral-900 focus:text-primary-100 disabled:bg-transparent disabled:text-neutral-disabled",
    tertiary2:
        "bg-transparent text-neutral-500 hover:text-neutral-900 focus:text-neutral-900 disabled:text-neutral-disabled",
    link: "bg-transparent hover:bg-brand-bg-hover focus:bg-brand-bg-focus text-primary-500 focus:text-primary-500 disabled:text-neutral-300 disabled:hover:bg-transparent",
    fill: "bg-primary-500 hover:bg-primary-400 focus:bg-primary-300 text-[#fff] disabled:bg-neutral-300 disabled:text-neutral-disabled",
    outline:
        "bg-transparent hover:bg-slate-200 focus:bg-slate-300 text-neutral-900 hover:text-primary-500 border border-brand-border disabled:text-neutral-disabled",
};

export default function Button({
    mode = "default", // { default, icon, fab }
    variant = "primary", // { primary, secondary, tertiary, tertiary2, link, fill, outline }
    size = "l", // { xl, l, m, s, xs }
    shape = "rectangle", // { rectangle, radius, circle }
    disabled = false, // { true, false }
    icon_pos = "center", // { center, left, right }
    type = "button", // { button, submit, reset }
    className = "", // { Allow extra classes override }
    icon: Icon, // { Renaming prop to capitalize for component usage }
    onClick, // { function to call when button is clicked }
    children, // { The text or inner content }
}) {
    // 2. DERIVED VALUES (Calculated every render)
    const hasText = Boolean(children);
    const sizeClass = SIZES[mode]?.[size] || SIZES.default.l;
    const variantClass = VARIANTS[variant] || VARIANTS.primary;
    const shapeClass =
        shape !== "radius"
            ? SHAPES[shape] || SHAPES.rectangle
            : mode === "fab"
              ? FAB_RADIUS[size] || SHAPES.radius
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
