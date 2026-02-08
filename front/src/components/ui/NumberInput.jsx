import React, { useRef, useEffect, useCallback } from 'react';
import { 
    Info, CircleAlert, CheckCircle, TriangleAlert, ChevronUp, ChevronDown 
} from 'lucide-react';

const icons = { default: Info, error: CircleAlert, success: CheckCircle, warning: TriangleAlert };

export default function NumberInput({
    size = "l",
    shape = "rectangle",
    placeholder = "placeholder",
    disabled = false,
    max = 1000000000,
    min = -1000000000,
    value,
    state = "default",
    message,
    onChange,
    onBlur,
    className = ""
}) {
    const inputRef = useRef(null);
    const holdIntervalRef = useRef(null);
    const valueRef = useRef(value);
    
    useEffect(() => {
        valueRef.current = value;
    }, [value]);
    
    const StateIcon = icons[state] || icons.default;

    // Styles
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

    // Icon Color
    const iconColor = {
        default: "text-neutral-900",
        error: "text-red-500",
        warning: "text-yellow-500",
        success: "text-green-500",
    }[disabled ? 'disabled' : state] || "text-neutral-300";

    const msgColors = { default: "text-neutral-500", error: "text-red-500", warning: "text-yellow-500", success: "text-green-600" }[disabled ? 'default' : state];

    // Handlers
    const handleChange = (e) => {
        const next = e.target.value;
        if (onChange && (next === "" || next === "-" || /^-?\d*\.?\d*$/.test(next))) onChange(e);
    };

    const handleBlur = () => {
        const num = Number(value);
        if (onChange) onChange({ target: { value: Number.isNaN(num) ? 0 : Math.min(Math.max(num, min), max) } });
        if (onBlur) onBlur();
    };

    const increase = useCallback(() => {
        const typed = Number(valueRef.current);
        const num = Number.isNaN(typed) ? 0 : typed;
        if (onChange) onChange({ target: { value: Math.min(num + 1, max) } });
    }, [onChange, max]);

    const decrease = useCallback(() => {
        const typed = Number(valueRef.current);
        const num = Number.isNaN(typed) ? 0 : typed;
        if (onChange) onChange({ target: { value: Math.max(num - 1, min) } });
    }, [onChange, min]);

    const stopHold = useCallback(() => {
        clearInterval(holdIntervalRef.current);
        holdIntervalRef.current = null;
    }, []);

     
    const handleIncreaseHold = useCallback((e) => {
        e.preventDefault();
        if (disabled || holdIntervalRef.current) return;
        increase();
        if (inputRef.current) inputRef.current.focus();
        holdIntervalRef.current = setInterval(increase, 100);
    }, [disabled, increase]);

     
    const handleDecreaseHold = useCallback((e) => {
        e.preventDefault();
        if (disabled || holdIntervalRef.current) return;
        decrease();
        if (inputRef.current) inputRef.current.focus();
        holdIntervalRef.current = setInterval(decrease, 100);
    }, [disabled, decrease]);

    return (
        <div className={wrapperClasses}>
            <div className="relative">
                <input
                    type="text"
                    className={`${inputBase} ${sizes} ${shapes} ${states}`}
                    placeholder={placeholder}
                    disabled={disabled}
                    value={value}
                    ref={inputRef}
                    onBlur={handleBlur}
                    onChange={handleChange}
                />
                
                {/* Spinners Container */}
                <div className={`absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-[2px] ${disabled ? 'pointer-events-none' : ''}`}>
                    <ChevronUp 
                        className={`w-3 h-3 cursor-pointer hover:scale-110 active:scale-90 ${iconColor}`} 
                        onMouseDown={handleIncreaseHold} onMouseUp={stopHold} onMouseLeave={stopHold}
                    />
                    <ChevronDown 
                        className={`w-3 h-3 cursor-pointer hover:scale-110 active:scale-90 ${iconColor}`} 
                        onMouseDown={handleDecreaseHold} onMouseUp={stopHold} onMouseLeave={stopHold}
                    />
                </div>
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