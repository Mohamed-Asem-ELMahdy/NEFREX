import React from "react";

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const BASE_CLASSES = "font-sans tracking-[0px] transition-colors duration-200 text-brand-text-main";
const ALIGNS = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
};
const VARIANTS = {
    "larg-title": "text-[26px] leading-[32px]",
    title1: "text-[22px] leading-[26px]",
    title2: "text-[17px] leading-[22px]",
    title3: "text-[15px] leading-[20px]",
    headline: "text-[13px] leading-[16px]",
    body: "text-[13px] leading-[16px]",
    callout: "text-[12px] leading-[15px]",
    subheadline: "text-[11px] leading-[14px]",
    footnote: "text-[10px] leading-[13px]",
    caption1: "text-[10px] leading-[13px]",
    caption2: "text-[10px] leading-[13px]",
};
const WEIGHTS = {
    regular: "font-normal", // 400
    medium: "font-medium", // 500
    "semi-bold": "font-semibold", // 600
    bold: "font-bold", // 700
    heavy: "font-extrabold", // 800
};

export default function Text({
    as = "div", // { p, div, span, h1... }
    align = "left", // { left, center, right }
    variant = "body", // { larg-title, title1, title2, headline, body... }
    weight = "regular", // { regular, medium, semi-bold, bold, heavy }
    className = "",
    children,
}) {
    const Element = as;

    return (
        <Element
            className={`${BASE_CLASSES} ${ALIGNS[align]} ${VARIANTS[variant]} ${WEIGHTS[weight]} ${className}`}
        >
            {children}
        </Element>
    );
}
