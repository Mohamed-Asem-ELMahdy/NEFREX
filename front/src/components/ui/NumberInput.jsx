import React, { useRef, useEffect, useCallback } from "react";
import {
    Info,
    CircleAlert,
    CheckCircle,
    TriangleAlert,
    ChevronUp,
    ChevronDown,
} from "lucide-react";

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const ICONS = { default: Info, error: CircleAlert, success: CheckCircle, warning: TriangleAlert };
const SIZES = {
    l: "h-10     text-[13px] px-3 pe-8",
    m: "h-[34px] text-[13px] px-3 pe-8",
    s: "h-[25px] text-[12px] px-3 pe-8",
};
const SHAPES = {
    rectangle: "rounded",
    circle: "rounded-full",
};
const STATES = {
    default:
        "bg-transparent                    focus:bg-slate-100 text-neutral-900 border border-brand-input-border hover:border-primary-500 focus:border-primary-500 focus:ring-2 focus:ring-slate-100",
    error: "bg-transparent hover:bg-red-50    focus:bg-red-50    text-red-500     hover:text-neutral-900 focus:text-neutral-900 border border-red-500    ",
    warning:
        "bg-transparent hover:bg-yellow-50 focus:bg-yellow-50 text-yellow-500  hover:text-neutral-900 focus:text-neutral-900 border border-yellow-500 ",
    success:
        "bg-transparent hover:bg-green-50  focus:bg-green-50  text-green-500   hover:text-neutral-900 focus:text-neutral-900 border border-green-500  ",
};
const INPUT_BASE_STYLE = `w-full transition-all duration-300 ease-out outline-none font-sans font-normal placeholder-brand-placeholder 
                            disabled:placeholder-slate-500 disabled:bg-slate-200 disabled:text-slate-500 disabled:border-slate-200`;
const ICON_COLORS = {
    default: "text-neutral-900",
    error: "text-red-500",
    warning: "text-yellow-500",
    success: "text-green-500",
    disabled: "text-slate-500",
};
const MSG_COLORS = {
    default: "text-neutral-500",
    error: "text-red-500",
    warning: "text-yellow-500",
    success: "text-green-600",
};

export default function NumberInput({
    title = "Title", //{ label for the input field }
    size = "l", //{ l, m, s }
    shape = "rectangle", //{ rectangle, circle }
    placeholder = "placeholder", //{ text displayed inside the input field }
    disabled = false, //{ true, false }
    step = 1, //{ The incremental value by which the number changes when clicking the increase or decrease buttons }
    max = 1000000000, //{ maximum number inside the input field }
    min = -1000000000, //{ minimum number inside the input field }
    state = "default", //{ default, error, warning, success }
    className = "", //{ Allow extra classes override }
    value, //{ the value of this input }
    message, //{ message you want to display }
    onChange, //{ function to call when Input is Changed }
    onBlur, //{ function to call when the user leaves the input }
}) {
    // 2. STATES & REFS
    const inputRef = useRef(null);
    const holdIntervalRef = useRef(null);

    // 3. DERIVED VALUES (Calculated every render)
    const StateIcon = ICONS[state] || ICONS.default;
    const wrapperClasses = `relative w-full group ${className}`;
    const iconColor = disabled ? ICON_COLORS.disabled : ICON_COLORS[state] || ICON_COLORS.default;
    const msgColors = MSG_COLORS[disabled ? "default" : state];

    // 4. EFFECTS
    useEffect(() => {
        return () => clearInterval(holdIntervalRef.current);
    }, []);

    // 5. HANDLERS
    const handleChange = useCallback(
        (e) => {
            const next = e.target.value;
            if (onChange && (next === "" || next === "-" || /^-?\d*\.?\d*$/.test(next))) {
                onChange(e);
            }
        },
        [onChange]
    );

    const handleBlur = useCallback(() => {
        let num = parseFloat(value);
        if (Number.isNaN(num)) num = Math.max(0, min);

        const validated = Math.min(Math.max(num, min), max);
        const fixed = parseFloat(validated.toFixed(10));

        onChange?.({ target: { value: fixed.toString() } });
        onBlur?.();
    }, [value, min, max, onChange, onBlur]);

    const startHold = useCallback(
        (action) => (e) => {
            e.preventDefault();
            if (disabled || holdIntervalRef.current) return;

            action();
            inputRef.current?.focus();

            holdIntervalRef.current = setInterval(action, 100);
        },
        [disabled]
    );

    const stopHold = useCallback(() => {
        clearInterval(holdIntervalRef.current);
        holdIntervalRef.current = null;
    }, []);

    // Improve the increment logic for better precision
    const stepValue = useCallback(
        (delta) => {
            const current = parseFloat(value) || 0;
            const next = Math.min(Math.max(current + delta, min), max);
            const fixed = parseFloat(next.toFixed(10));

            onChange?.({ target: { value: fixed.toString() } });
        },
        [value, min, max, onChange]
    );

    const increase = useCallback(() => stepValue(step), [stepValue, step]);
    const decrease = useCallback(() => stepValue(-step), [stepValue, step]);

    return (
        <div className={wrapperClasses}>
            <label className="block mb-1.5 text-sm font-medium text-brand-text-main">{title}</label>
            <div className="relative">
                <input
                    type="text"
                    className={`${INPUT_BASE_STYLE} ${SIZES[size]} ${SHAPES[shape]} ${STATES[state]}`}
                    placeholder={placeholder}
                    disabled={disabled}
                    value={value}
                    ref={inputRef}
                    onBlur={handleBlur}
                    onChange={handleChange}
                />
                <div
                    className={`absolute end-3 top-1/2 -translate-y-1/2 flex flex-col gap-[2px] ${disabled ? "pointer-events-none" : ""}`}
                >
                    <ChevronUp
                        strokeWidth={3}
                        className={`w-3 h-3 cursor-pointer hover:scale-110 active:scale-90 outline-none ${iconColor}`}
                        onMouseDown={startHold(increase)}
                        onMouseUp={stopHold}
                        onMouseLeave={stopHold}
                    />
                    <ChevronDown
                        strokeWidth={3}
                        className={`w-3 h-3 cursor-pointer hover:scale-110 active:scale-90 outline-none ${iconColor}`}
                        onMouseDown={startHold(decrease)}
                        onMouseUp={stopHold}
                        onMouseLeave={stopHold}
                    />
                </div>
            </div>
            {message && (
                <div
                    className={`mt-1.5 flex items-start gap-1.5 text-[13px] leading-normal ${msgColors}`}
                >
                    <StateIcon className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="break-words min-w-0 flex-1">{message}</span>
                </div>
            )}
        </div>
    );
}
