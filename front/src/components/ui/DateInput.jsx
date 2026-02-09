import React, { useRef } from 'react';
import { Info, CircleAlert, CheckCircle, TriangleAlert, Calendar } from 'lucide-react';

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const ICONS = { default: Info, error: CircleAlert, success: CheckCircle, warning: TriangleAlert };
const SIZES = { 
    l: "h-10 text-[13px] px-3 pr-8", 
    m: "h-[34px] text-[13px] px-3 pr-8", 
    s: "h-[25px] text-[12px] px-3 pr-8" 
};
const SHAPES = { 
    rectangle: "rounded", 
    circle:    "rounded-full" 
};
const STATES = {
    default: "bg-white border border-neutral-200 text-neutral-900 hover:border-primary-500 focus:border-primary-500 focus:bg-primary-50 focus:ring-2 focus:ring-primary-100",
    error:   "bg-white border border-red-500 text-red-500 hover:bg-red-50 hover:text-neutral-900 focus:bg-red-50 focus:text-neutral-900",
    warning: "bg-white border border-yellow-500 text-yellow-500 hover:bg-yellow-50 hover:text-neutral-900 focus:bg-yellow-50 focus:text-neutral-900",
    success: "bg-white border border-green-500 text-green-500 hover:bg-green-50 hover:text-neutral-900 focus:bg-green-50 focus:text-neutral-900",
};
const INPUT_BASE_STYLE = "w-full transition-all duration-300 ease-out outline-none font-sans font-normal placeholder-neutral-300 disabled:placeholder-neutral-200 disabled:bg-neutral-100 disabled:text-neutral-300 disabled:border-neutral-200 disabled:cursor-not-allowed";
const ICON_COLORS = {
    default:  "text-neutral-900",
    error:    "text-red-500",
    warning:  "text-yellow-500",
    success:  "text-green-500",
    disabled: "text-neutral-300"
};
const MSG_COLORS = { 
    default: "text-neutral-500", 
    error:   "text-red-500", 
    warning: "text-yellow-500", 
    success: "text-green-600" 
};


export default function DateInput({
    size        = "l",              //{ l, m, s }
    shape       = "rectangle",      //{ rectangle, circle }
    placeholder = "placeholder",    //{ text displayed inside the input field }
    disabled    = false,            //{ true, false }
    min         = "0000-01-01",     //{ minimum date user can enter }
    max         = "9999-01-01",     //{ maximum date user can enter }
    state       = "default",        //{ default, error, warning, success }
    className   = "",               //{ Allow extra classes override }
    value,                          //{ the value of this input } 
    message,                        //{ message you want to display }
    onChange,                       //{ function to call when Input is Changed }
    onBlur,                         //{ function to call when the user leaves the input }
}) {

    // 2. STATES & REFS
    const inputRef = useRef(null);

    // 3. DERIVED VALUES (Calculated every render)
    const StateIcon      = ICONS[state] || ICONS.default;
    const iconColor      = disabled ? ICON_COLORS.disabled : (ICON_COLORS[state] || ICON_COLORS.default);
    const msgColors      = MSG_COLORS[disabled ? 'default' : state];
    const wrapperClasses = `relative w-full group ${className}`;

    // 4. HANDLERS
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
                <style>{`input[type="date"]::-webkit-calendar-picker-indicator { display: none; -webkit-appearance: none; }`}</style>
                
                <input
                    type="date"
                    className={`${INPUT_BASE_STYLE} ${SIZES[size]} ${SHAPES[shape]} ${STATES[state]}`}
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
                <div className={`mt-1.5 flex items-start gap-1.5 text-[13px] leading-normal ${msgColors}`}>
                    <StateIcon className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="break-words min-w-0 flex-1">{message}</span>
                </div>
            )}
        </div>
    );
}