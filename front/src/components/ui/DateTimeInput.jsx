import { useRef } from "react";
import {
    Info,
    CircleAlert,
    CheckCircle,
    TriangleAlert,
    Calendar,
    CalendarClock,
    Clock,
} from "lucide-react";
import DateTimePicker from "./DateTimePicker";

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const ICONS = { default: Info, error: CircleAlert, success: CheckCircle, warning: TriangleAlert };
const SIZES = {
    l: "h-10 text-[13px] px-3 pe-8",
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
const INPUT_BASE_STYLE = `w-full transition-all duration-300 ease-out outline-none font-sans font-normal placeholder-brand-placeholder hover:cursor-pointer focus:cursor-pointer 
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

const getPlaceHolder = (is24Hour, dateOnly, timeOnly) => {
    const timeFmt = is24Hour ? "HH:mm" : "HH:mm AM";

    if (timeOnly) return timeFmt;
    if (dateOnly) return "YYYY-MM-DD";

    return `YYYY-MM-DD ${timeFmt}`; // Default: Date + Time
};

export default function DateTimeInput({
    title = "Title", //{ label for the input field }
    size = "l", //{ l, m, s }
    shape = "rectangle", //{ rectangle, circle }
    placeholder, //{ text displayed inside the input field }
    disabled = false, //{ true, false }
    dateOnly = false, //{ to display date only }
    timeOnly = false, //{ to display time only }
    is24Hour = false, //{ to make time 24 hours }
    min = "0000-01-01", //{ minimum date user can enter }
    max = "9999-01-01", //{ maximum date user can enter }
    state = "default", //{ default, error, warning, success }
    className = "", //{ Allow extra classes override }
    value, //{ the value of this input }
    message, //{ message you want to display }
    onChange, //{ function to call when Input is Changed }
    onBlur, //{ function to call when the user leaves the input }
}) {
    // 2. STATES & REFS
    const inputRef = useRef(null);
    const pickerRef = useRef(null);

    // 3. DERIVED VALUES (Calculated every render)
    const StateIcon = ICONS[state] || ICONS.default;
    const iconColor = disabled ? ICON_COLORS.disabled : ICON_COLORS[state] || ICON_COLORS.default;
    const msgColors = MSG_COLORS[disabled ? "default" : state];
    const wrapperClasses = `relative w-full group ${className}`;
    const activePlaceholder = placeholder ?? getPlaceHolder(is24Hour, dateOnly, timeOnly);
    const ModeIcon = dateOnly ? Calendar : timeOnly ? Clock : CalendarClock;

    // 4. HANDLERS
    const openCalendar = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!inputRef.current || disabled) return;

        if (pickerRef.current.isOpen()) {
            pickerRef.current.close();
        } else {
            // Ensure input has focus when opening for accessibility
            inputRef.current?.focus();
            pickerRef.current.open();
        }
    };

    return (
        <div className={wrapperClasses}>
            <label className="block mb-1.5 text-sm font-medium text-brand-text-main">{title}</label>
            <div className="relative">
                <input
                    type="text"
                    className={`${INPUT_BASE_STYLE} ${SIZES[size]} ${SHAPES[shape]} ${STATES[state]} rtl:text-right ltr:text-left [unicode-bidi:plaintext]`}
                    placeholder={activePlaceholder}
                    disabled={disabled}
                    value={value}
                    ref={inputRef}
                    readOnly={true}
                    onMouseDown={openCalendar}
                />

                <ModeIcon
                    className={`absolute end-2 top-1/2 -translate-y-1/2 w-4 h-4 cursor-pointer outline-none ${iconColor}`}
                    onMouseDown={openCalendar}
                />

                <DateTimePicker
                    ref={pickerRef}
                    inputRef={inputRef}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    dateOnly={dateOnly}
                    timeOnly={timeOnly}
                    is24Hour={is24Hour}
                    min={min}
                    max={max}
                    isDateInput={true}
                />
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
