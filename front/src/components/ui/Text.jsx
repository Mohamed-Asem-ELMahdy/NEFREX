import React from 'react';

export default function Text({
    as = "div",                  // { p, div, span, h1... }
    align = "left",              // { left, center, right }
    variant = "body",            // { larg-title, title1, title2, headline, body... }
    weight = "regular",          // { regular, medium, semi-bold, bold, heavy }
    color = "light-opaque-primary", // { light-opaque-primary, light-opaque-secondary... }
    children,
    className = ""
}) {

    // 1. Base Styles
    const baseClasses = "font-sans tracking-[0px] transition-colors duration-200";

    // 2. Alignment Config
    const aligns = {
        left: "text-left",
        center: "text-center",
        right: "text-right",
    }[align];

    // 3. Variant Config (Font Size / Line Height)
    const variants = {
        "larg-title":  "text-[26px] leading-[32px]",
        "title1":      "text-[22px] leading-[26px]",
        "title2":      "text-[17px] leading-[22px]",
        "title3":      "text-[15px] leading-[20px]",
        "headline":    "text-[13px] leading-[16px]",
        "body":        "text-[13px] leading-[16px]",
        "callout":     "text-[12px] leading-[15px]",
        "subheadline": "text-[11px] leading-[14px]",
        "footnote":    "text-[10px] leading-[13px]",
        "caption1":    "text-[10px] leading-[13px]",
        "caption2":    "text-[10px] leading-[13px]",
    }[variant] || "text-[13px] leading-[16px]";

    // 4. Weight Config
    const weights = {
        "regular":   "font-normal",    // 400
        "medium":    "font-medium",    // 500
        "semi-bold": "font-semibold",  // 600
        "bold":      "font-bold",      // 700
        "heavy":     "font-extrabold", // 800
    }[weight] || "font-normal";

    // 5. Color Config (Mapping your HSLA values)
    const colors = {
        // Light Opaque (Black based)
        "light-opaque-primary":   "text-[hsla(0,0%,0%,0.85)]",
        "light-opaque-secondary": "text-[hsla(0,0%,0%,0.50)]",
        "light-opaque-tertiary":  "text-[hsla(0,0%,0%,0.25)]",

        // Dark Opaque (White based)
        "dark-opaque-primary":    "text-[hsla(0,0%,100%,0.85)]",
        "dark-opaque-secondary":  "text-[hsla(0,0%,100%,0.55)]",
        "dark-opaque-tertiary":   "text-[hsla(0,0%,100%,0.25)]",

        // Light Vibrant
        "light-vibrant-primary":   "text-[hsla(0,0%,30%,1)]",
        "light-vibrant-secondary": "text-[hsla(0,0%,50%,1)]",
        "light-vibrant-tertiary":  "text-[hsla(0,0%,75%,1)]",

        // Dark Vibrant
        "dark-vibrant-primary":   "text-[hsla(0,0%,90%,1)]",
        "dark-vibrant-secondary": "text-[hsla(0,0%,49%,1)]",
        "dark-vibrant-tertiary":  "text-[hsla(0,0%,25%,1)]",
    }[color] || "text-[hsla(0,0%,0%,0.85)]";

    const Element = as;

    return (
        <Element className={`${baseClasses} ${aligns} ${variants} ${weights} ${colors} ${className}`}>
            {children}
        </Element>
    );
}