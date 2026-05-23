import React, { useRef, useState, useMemo } from "react";
import { Info, CircleAlert, CheckCircle, TriangleAlert, ChevronDown } from "lucide-react";

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const ICONS = { default: Info, error: CircleAlert, success: CheckCircle, warning: TriangleAlert };
const SIZES = {
    l: "h-10     text-[13px] px-3 pe-8",
    m: "h-[34px] text-[13px] px-3 pe-8",
    s: "h-[25px] text-[12px] px-3 pe-8",
};
const SHAPES = { rectangle: "rounded", circle: "rounded-full" };
const STATES = {
    default:
        "bg-transparent                    focus:bg-slate-100 text-neutral-900 border border-brand-input-border hover:border-primary-500 focus:border-primary-500 focus:ring-2 focus:ring-slate-100",
    error: "bg-transparent hover:bg-red-50    focus:bg-red-50    text-red-500     hover:text-neutral-900 focus:text-neutral-900 border border-red-500    ",
    warning:
        "bg-transparent hover:bg-yellow-50 focus:bg-yellow-50 text-yellow-500  hover:text-neutral-900 focus:text-neutral-900 border border-yellow-500 ",
    success:
        "bg-transparent hover:bg-green-50  focus:bg-green-50  text-green-500   hover:text-neutral-900 focus:text-neutral-900 border border-green-500  ",
};
const INPUT_BASE_STYLE = `w-full transition-all duration-300 ease-out outline-none font-sans font-normal placeholder-brand-placeholder hover:cursor-pointer focus:cursor-text 
                            disabled:placeholder-slate-500 disabled:bg-slate-200 disabled:text-slate-500 disabled:border-slate-200 disabled:pointer-events-none`;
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

export default function SelectInput({
    title = "Title", //{ label for the input field }
    size = "l", //{ l, m, s }
    shape = "rectangle", //{ rectangle, circle }
    searchText = "Type to search...", //{ What they see when the dropdown is open }
    selectText = "Select an option", //{ What text see before clicking }
    disabled = false, //{ true, false }
    options = [], //{ [{ label, value }] }
    maxLength = 100, //{ maximum number of characters user can enter }
    state = "default", //{ default, error, warning, success }
    className = "", //{ Allow extra classes override }
    value, //{ the value of this input }
    message, //{ message you want to display }
    onChange, //{ function to call when Input is Changed }
    onBlur, //{ function to call when the user leaves the input }
    name = "",
}) {
    // 2. STATES & REFS
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const inputRef = useRef(null);

    // 3. DERIVED VALUES (Calculated every render)
    const valuesMap = useMemo(() => new Map(options.map((o) => [o.value, o])), [options]);
    const labelsMap = useMemo(
        () => new Map(options.map((o) => [o.label.toLowerCase(), o])),
        [options]
    );
    const StateIcon = ICONS[state] || ICONS.default;
    const iconColor = disabled ? ICON_COLORS.disabled : ICON_COLORS[state] || ICON_COLORS.default;
    const msgColors = MSG_COLORS[disabled ? "default" : state];
    const wrapperClasses = `relative w-full group ${className}`;
    const filteredOptions = useMemo(() => {
        if (!isTyping || !search) return options;
        return options.filter((opt) => opt.label.toLowerCase().includes(search.toLowerCase()));
    }, [isTyping, search, options]);
    const selectedOption = useMemo(() => {
        return valuesMap.get(value) || null;
    }, [value, valuesMap]);

    // 4. HANDLERS
    const handleFocus = () => {
        setOpen(true);
        setIsTyping(false); // Reset typing status so they see the full list on click
        setSearch(""); // Clear search query
    };

    const handleBlur = () => {
        setTimeout(() => {
            setOpen(false);
            setIsTyping(false);
            if (onBlur) onBlur();
        }, 200);
    };

    const handleSelect = (option) => {
        setOpen(false);
        setIsTyping(false);
        setSearch("");
        if (onChange) onChange({ target: { name, value: option.value } });
    };

    const handleInputChange = (e) => {
        const inputValue = e.target.value;
        setSearch(inputValue);
        setIsTyping(true); // User started typing, now we filter!
        if (!open) setOpen(true);

        const exactMatch = labelsMap.get(inputValue.toLowerCase());

        if (exactMatch && onChange) {
            onChange({ target: { name, value: exactMatch.value } });
        }
    };

    const getDisplayValue = () => {
        if (open) return search;
        return selectedOption ? selectedOption.label : selectText;
    };

    const highlightText = (text, query) => {
        if (!query || !isTyping || selectedOption?.label === text) return text;
        const parts = text.split(
            new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi")
        );
        return (
            <span>
                {parts.map((part, i) =>
                    part.toLowerCase() === query.toLowerCase() ? (
                        <mark key={i} className="text-neutral-900 bg-slate-300 py-0.5 rounded">
                            {part}
                        </mark>
                    ) : (
                        part
                    )
                )}
            </span>
        );
    };

    return (
        <div className={wrapperClasses}>
            <label className="block mb-1.5 text-sm font-medium text-brand-text-main">{title}</label>
            <div className="relative">
                <input
                    type="text"
                    className={`${INPUT_BASE_STYLE} ${SIZES[size]} ${SHAPES[shape]} ${STATES[state]}`}
                    value={getDisplayValue()}
                    placeholder={selectedOption ? selectedOption.label : searchText}
                    disabled={disabled}
                    ref={inputRef}
                    onFocus={handleFocus}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    maxLength={maxLength}
                    name={name}
                />

                <ChevronDown
                    className={`
                        absolute end-2 top-1/2 -translate-y-1/2 w-4 h-4 transition-transform duration-300
                        ${open ? "rotate-180" : "rotate-0"}
                        ${iconColor}
                        ${disabled ? `` : `cursor-pointer`}
                    `}
                    onMouseDown={(e) => {
                        e.preventDefault();
                        if (open) {
                            inputRef.current?.blur();
                            setOpen(false);
                        } else {
                            inputRef.current?.focus();
                        }
                    }}
                />

                {open && (
                    <ul className="absolute z-50 w-full mt-1.5 py-1 bg-brand-bg-window rounded-lg max-h-[190px] overflow-y-auto border-1 border-gray-300 shadow-sm">
                        {filteredOptions.length === 0 && (
                            <li className="px-3.5 py-2.5 text-sm text-neutral-500">
                                لا توجد نتائج
                            </li>
                        )}
                        {filteredOptions.map((option) => {
                            const isSelected = value === option.value;
                            return (
                                <li
                                    key={option.value}
                                    role="option"
                                    aria-selected={isSelected}
                                    className={`
                                        px-3.5 py-2.5 text-sm cursor-pointer transition-colors duration-200 mx-0.5 rounded-lg
                                        ${
                                            isSelected
                                                ? "bg-primary-500 text-[#fff] font-medium "
                                                : "text-neutral-700 hover:bg-gray-300/50 hover:text-brand-text-main"
                                        }
                                    `}
                                    onMouseDown={() => handleSelect(option)}
                                >
                                    {highlightText(option.label, search)}
                                </li>
                            );
                        })}
                    </ul>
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
