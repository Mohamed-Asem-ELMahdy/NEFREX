import React, { useRef } from 'react';
import { 
    Info, CircleAlert, CheckCircle, TriangleAlert, Calendar 
} from 'lucide-react';

const icons = { default: Info, error: CircleAlert, success: CheckCircle, warning: TriangleAlert };

export default function DateInput({
    size = "l",
    shape = "rectangle",
    placeholder = "placeholder",
    disabled = false,
    min = "0000-01-01",
    max = "9999-01-01",
    value,
    state = "default",
    message,
    onChange,
    onBlur,
    className = ""
}) {
    const inputRef = useRef(null);
    const StateIcon = icons[state] || icons.default;

    // Styles (Same as TextInput)
    const wrapperClasses = `relative w-fit group ${className}`;
    const inputBase = "w-[237px] transition-all duration-300 ease-out outline-none font-sans font-normal placeholder-neutral-300 disabled:placeholder-neutral-200 disabled:bg-neutral-100 disabled:text-neutral-300 disabled:border-neutral-200 disabled:cursor-not-allowed";
    const sizes = { l: "h-10 text-[13px] px-3 pr-8", m: "h-[34px] text-[13px] px-3 pr-8", s: "h-[25px] text-[12px] px-3 pr-8" }[size];
    const shapes = { rectangle: "rounded", circle: "rounded-full" }[shape];
    const states = {
        default: "bg-white border border-neutral-200 text-neutral-900 hover:border-primary-500 focus:border-primary-500 focus:bg-primary-50 focus:ring-2 focus:ring-primary-100",
        error: "bg-white border border-red-500 text-red-500 hover:bg-red-50 hover:text-neutral-900 focus:bg-red-50 focus:text-neutral-900",
        warning: "bg-white border border-yellow-500 text-yellow-500 hover:bg-yellow-50 hover:text-neutral-900 focus:bg-yellow-50 focus:text-neutral-900",
        success: "bg-white border border-green-500 text-green-500 hover:bg-green-50 hover:text-neutral-900 focus:bg-green-50 focus:text-neutral-900",
    }[state];

    // Icon Color matches text color of state
    const iconColor = {
        default: "text-neutral-900",
        error: "text-red-500",
        warning: "text-yellow-500",
        success: "text-green-500",
    }[disabled ? 'disabled' : state] || "text-neutral-300";

    const msgColors = { default: "text-neutral-500", error: "text-red-500", warning: "text-yellow-500", success: "text-green-600" }[disabled ? 'default' : state];

    const openCalendar = (e) => {
        e.preventDefault();
        if (!inputRef.current || disabled) return;
        inputRef.current.focus();
        if (inputRef.current.showPicker) inputRef.current.showPicker();
    };

    return (
        <div className={wrapperClasses}>
            <div className="relative">
                {/* CSS to hide native calendar indicator */}
                <style>{`
                    input[type="date"]::-webkit-calendar-picker-indicator { display: none; -webkit-appearance: none; }
                `}</style>
                
                <input
                    type="date"
                    className={`${inputBase} ${sizes} ${shapes} ${states}`}
                    placeholder={placeholder}
                    disabled={disabled}
                    value={value}
                    ref={inputRef}
                    onBlur={onBlur}
                    onChange={onChange}
                    min={min}
                    max={max}
                />
                
                <Calendar
                    className={`absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 cursor-pointer ${iconColor}`}
                    onMouseDown={openCalendar}
                />
            </div>
            {message && (
                <div className={`mt-1.5 flex items-center gap-1 text-[13px] leading-tight ${msgColors}`}>
                    <StateIcon className="w-4 h-4" />
                    <span>{message}</span>
                </div>
            )}
        </div>
    );
}