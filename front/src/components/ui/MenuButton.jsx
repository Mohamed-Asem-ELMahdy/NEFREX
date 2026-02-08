import React, { useState, useEffect, useRef } from 'react';
// Assuming you have a standard icon set, or import specific SVG
import { ChevronDown } from "lucide-react"; // Example import, replace with your assets

export default function MenuButton({
    variant = "primary",
    size = "l",
    shape = "rectangle",
    disabled = false,
    options = [], // [{ label, value }]
    label = "",
    value,
    icon: Icon,
    icon_pos = "left",
    onClick,
    onBlur,
    className = ""
}) {
    const [open, setOpen] = useState(false);
    const [displayValue, setDisplayValue] = useState(label);
    const wrapperRef = useRef(null);

    // Sync external onBlur logic
    useEffect(() => {
        if (onBlur) onBlur();
    }, [value, onBlur]);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleToggle = () => {
        if (disabled) return;
        setOpen((prev) => !prev);
    };

    const handleSelect = (option) => {
        setOpen(false);
        setDisplayValue(option.label);
        if (onClick) onClick({ target: { value: option.value } });
    };

    // --- Tailwind mappings for Menu Button specific styles ---
    const baseStyles = "flex items-center justify-between text-center font-sans font-medium transition-all duration-300 outline-none cursor-pointer gap-2 disabled:cursor-not-allowed w-full";
    
    const sizes = {
        l: "px-5 h-12 text-[15px]",
        m: "px-5 h-10 text-[15px]",
        s: "px-4 h-[34px] text-[13px]",
        xs: "px-3 h-[25px] text-[12px]",
    };

    const shapes = {
        rectangle: "rounded-none",
        radius: "rounded",
        circle: "rounded-full",
    };

    const variants = {
        primary: "bg-primary-500 text-white hover:bg-primary-400 focus:bg-primary-300 disabled:bg-neutral-300",
        secondary: "bg-transparent border border-neutral-200 text-neutral-900 hover:text-primary-500 focus:border-primary-500 disabled:text-neutral-300 disabled:border-neutral-300",
        tertiary: "text-neutral-500 bg-transparent hover:text-neutral-900 focus:text-primary-500 disabled:text-neutral-300",
        tertiary2: "bg-sand text-neutral-500 hover:text-neutral-900 focus:text-neutral-900 disabled:text-neutral-300",
        link: "text-primary-500 bg-transparent hover:bg-primary-50 disabled:text-neutral-300",
    };

    const sizeClass = sizes[size] || sizes.l;
    const shapeClass = shapes[shape] || shapes.rectangle;
    const variantClass = variants[variant] || variants.primary;

    return (
        <div className={`relative w-fit ${className}`} ref={wrapperRef}>
            <button
                type="button"
                className={`${baseStyles} ${sizeClass} ${shapeClass} ${variantClass}`}
                disabled={disabled}
                onClick={handleToggle}
            >
                <div className="flex items-center gap-2">
                    {Icon && icon_pos === "left" && <Icon className="w-[1em] h-[1em]" />}
                    <span className="pr-4">{displayValue}</span>
                    {Icon && icon_pos === "right" && <Icon className="w-[1em] h-[1em]" />}
                </div>

                <ChevronDown 
                    className={`w-[1.2em] h-[1.2em] transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`} 
                />
            </button>

            {/* Dropdown Menu */}
            {open && (
                <ul className="absolute z-50 w-full min-w-[150px] mt-1.5 py-1 bg-white rounded-xl shadow-[0_6px_16px_rgba(0,0,0,0.12)] max-h-[180px] overflow-y-auto list-none text-left border border-neutral-100">
                    {options.map((option) => {
                        const isSelected = value === option.value;
                        return (
                            <li
                                key={option.value}
                                role="option"
                                aria-selected={isSelected}
                                className={`
                                    px-3.5 py-2.5 text-sm cursor-pointer transition-colors duration-200 mx-1 rounded-lg
                                    ${isSelected 
                                        ? "bg-primary-500 text-white font-medium hover:bg-primary-300" 
                                        : "bg-white text-neutral-900 hover:bg-neutral-disabled"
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