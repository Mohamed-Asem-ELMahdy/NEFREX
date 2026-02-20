import { useState, useEffect, useRef, useMemo } from "react";
import { ChevronDown } from "lucide-react";

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const SIZES = {
    l: "px-5 h-12     text-[15px]",
    m: "px-5 h-10     text-[15px]",
    s: "px-4 h-[34px] text-[13px]",
    xs: "px-3 h-[25px] text-[12px]",
};
const SHAPES = {
    rectangle: "rounded-none",
    radius: "rounded",
    circle: "rounded-full",
};
const INPUT_BASE_STYLE =
    "flex items-center justify-center  text-center font-sans font-medium transition-all duration-300 outline-none cursor-pointer gap-2 w-full ease-out disabled:pointer-events-none";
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
};

export default function MenuButton({
    variant = "primary", //{ primary, secondary, tertiary, tertiary2, link }
    size = "l", //{ l, m, s, xs }
    shape = "rectangle", //{ rectangle, radius, circle }
    disabled = false, //{ true, false }
    options = [], //{ [{ label, value }] }
    label = "", //{ the label of this MenuButton }
    icon_pos = "left", //{ left, right }
    className = "", //{ Allow extra classes override }
    icon: Icon, //{ give it icon name }
    value, //{ the value of this MenuButton }
    onClick, //{ function to call when button is clicked }
    onBlur, //{ function to call when the user leaves the MenuButton }
}) {
    // 2. STATES & REFS
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef(null);

    // 3. DERIVED VALUES (Calculated every render)
    const sizeClass = SIZES[size] || SIZES.l;
    const shapeClass = SHAPES[shape] || SHAPES.rectangle;
    const variantClass = VARIANTS[variant] || VARIANTS.primary;
    const valuesMap = useMemo(() => new Map(options.map((o) => [o.value, o])), [options]);
    const buttonLabel = valuesMap.get(value)?.label || label;

    // 4. EFFECTS
    useEffect(() => {
        const handleClick = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    // 5. HANDLERS
    const handleSelect = (option) => {
        setOpen(false);
        if (onClick) onClick({ target: { value: option.value } });
    };

    return (
        <div className={`relative w-fit ${className}`} ref={wrapperRef}>
            <button
                type="button"
                className={`${INPUT_BASE_STYLE} ${sizeClass} ${shapeClass} ${variantClass}`}
                disabled={disabled}
                onClick={() => !disabled && setOpen(!open)}
                onBlur={onBlur}
            >
                <div className="flex items-center gap-2">
                    {Icon && icon_pos === "left" && <Icon className="w-[1.2em] h-[1.2em]" />}
                    <span className="pr-4">{buttonLabel}</span>
                    {Icon && icon_pos === "right" && <Icon className="w-[1.2em] h-[1.2em]" />}
                </div>

                <ChevronDown
                    className={`w-[1.2em] h-[1.2em] transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`}
                />
            </button>

            {/* Dropdown Menu */}
            {open && (
                <ul className="absolute z-50 w-full mt-1.5 py-1 bg-brand-bg-window rounded-lg max-h-[190px] overflow-y-auto border-1 border-gray-300 shadow-sm">
                    {options.map((option) => {
                        return (
                            <li
                                key={option.value}
                                className={`px-4 py-2 text-sm cursor-pointer transition-all  mx-1 mb-1 rounded-lg ${
                                    value === option.value
                                        ? "bg-primary-500 text-[#fff] font-medium "
                                        : "text-neutral-700 hover:bg-gray-300/50 hover:text-brand-text-main"
                                }
                                `}
                                onClick={() => handleSelect(option)}
                            >
                                {option.label}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
