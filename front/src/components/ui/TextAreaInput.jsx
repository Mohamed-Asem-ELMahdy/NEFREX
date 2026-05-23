import React, { useRef } from "react";
import { XCircle, Info, CircleAlert, CheckCircle, TriangleAlert } from "lucide-react";

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const ICONS = { default: Info, error: CircleAlert, success: CheckCircle, warning: TriangleAlert };
const SIZES = {
    l: "h-[100px] text-[13px] px-2 py-2 pe-8",
    m: "h-[80px]  text-[13px] px-2 py-2 pe-8",
    s: "h-[60px]  text-[12px] px-2 py-2 pe-8",
};
const SHAPES = { rectangle: "rounded", circle: "rounded-[20px]" };
const STATES = {
    default:
        "bg-transparent                    focus:bg-slate-100 text-neutral-900 border border-brand-input-border hover:border-primary-500 focus:border-primary-500 focus:ring-2 focus:ring-slate-100",
    error: "bg-transparent hover:bg-red-50    focus:bg-red-50    text-red-500     hover:text-neutral-900 focus:text-neutral-900 border border-red-500    ",
    warning:
        "bg-transparent hover:bg-yellow-50 focus:bg-yellow-50 text-yellow-500  hover:text-neutral-900 focus:text-neutral-900 border border-yellow-500 ",
    success:
        "bg-transparent hover:bg-green-50  focus:bg-green-50  text-green-500   hover:text-neutral-900 focus:text-neutral-900 border border-green-500  ",
};
const INPUT_BASE_STYLE = `w-full resize-none overflow-y-auto transition-all duration-300 ease-out outline-none font-sans font-normal placeholder-brand-placeholder 
                            disabled:placeholder-slate-500 disabled:bg-slate-200 disabled:text-slate-500 disabled:border-slate-200`;
const MSG_COLORS = {
    default: "text-neutral-500",
    error: "text-red-500",
    warning: "text-yellow-500",
    success: "text-green-600",
};

export default function TextAreaInput({
    title = "Title", //{ label for the input field }
    size = "l", //{ l, m, s }
    shape = "rectangle", //{ rectangle, circle }
    placeholder = "placeholder", //{ text displayed inside the input field }
    disabled = false, //{ true, false }
    maxLength = 10000, //{ maximum number of letters user can enter }
    state = "default", //{ default, error, warning, success }
    className = "", //{ Allow extra classes override }
    value, //{ the value of this input }
    message, //{ message you want to display }
    onChange, //{ function to call when Input is Changed }
    onBlur, //{ function to call when the user leaves the input}
    name = "",
}) {
    // 2. STATES & REFS
    const StateIcon = ICONS[state] || ICONS.default;
    const inputRef = useRef(null);

    // 3. DERIVED VALUES (Calculated every render)
    const wrapperClasses = `relative w-full group ${className}`;
    const msgColors = MSG_COLORS[disabled ? "default" : state];

    // 5. HANDLERS
    const handleClear = (e) => {
        e.preventDefault();
        if (onChange) onChange({ target: { value: "" } });
        if (inputRef.current) inputRef.current.focus();
    };

    return (
        <div className={wrapperClasses}>
            <label className="block mb-1.5 text-sm font-medium text-brand-text-main">{title}</label>
            <div className={`relative overflow-hidden ${SHAPES[shape]} ${STATES[state]}`}>
                <textarea
                    className={`${INPUT_BASE_STYLE} ${SIZES[size]} border-none bg-transparent`}
                    placeholder={placeholder}
                    disabled={disabled}
                    value={value}
                    ref={inputRef}
                    onBlur={onBlur}
                    onChange={onChange}
                    maxLength={maxLength}
                    name={name}
                />

                {!disabled && value && (
                    <XCircle
                        className={`
                            absolute end-2 top-3 w-4 h-4 cursor-pointer text-slate-500 hover:text-slate-700 outline-none
                            opacity-0 pointer-events-none group-hover:opacity-100 group-focus-within:opacity-100 group-hover:pointer-events-auto
                            transition-opacity duration-200
                        `}
                        onMouseDown={handleClear}
                    />
                )}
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
