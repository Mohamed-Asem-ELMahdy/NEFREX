import React, { useRef, useState, useEffect } from 'react';
import { 
    Info, CircleAlert, CheckCircle, TriangleAlert, Search 
} from 'lucide-react';

const icons = { default: Info, error: CircleAlert, success: CheckCircle, warning: TriangleAlert };

export default function SearchInput({
    size = "l",
    shape = "rectangle",
    placeholder = "placeholder",
    disabled = false,
    options = [],
    maxLength = 100,
    value,
    state = "default",
    message,
    onChange,
    onBlur,
    className = ""
}) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const inputRef = useRef(null);
    const StateIcon = icons[state] || icons.default;

    const filteredOptions = options.filter(opt => opt.label.toLowerCase().includes(search.toLowerCase()));

    // Wrapper & Input Styles (Consistent with SelectInput)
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

    const iconColor = {
        default: "text-neutral-900", error: "text-red-500", warning: "text-yellow-500", success: "text-green-500"
    }[disabled ? 'disabled' : state] || "text-neutral-300";
    const msgColors = { default: "text-neutral-500", error: "text-red-500", warning: "text-yellow-500", success: "text-green-600" }[disabled ? 'default' : state];

    useEffect(() => { if (onBlur) onBlur(); }, [value, onBlur]);

    const handleSearch = () => {
        if (disabled) return;
        setOpen(false);
        const found = options.find(opt => opt.label.toLowerCase() === search.toLowerCase());
        if (!found) { if (onChange) onChange({ target: { value: "" } }); return; }
        setSearch(found.label);
        if (onChange) onChange({ target: { value: found.value } });
    };

    const handleSelect = (option) => {
        setOpen(false);
        setSearch(option.label);
        if (onChange) onChange({ target: { value: option.value } });
    };

    return (
        <div className={wrapperClasses}>
            <div className="relative">
                <input
                    type="text"
                    className={`${inputBase} ${sizes} ${shapes} ${states}`}
                    value={search}
                    placeholder={placeholder}
                    disabled={disabled}
                    ref={inputRef}
                    onFocus={() => setOpen(true)}
                    onChange={(e) => setSearch(e.target.value)}
                    onBlur={() => setTimeout(() => setOpen(false), 200)}
                    maxLength={maxLength}
                />
                
                <Search
                    className={`
                        absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 cursor-pointer transition-transform duration-300
                        ${open ? 'rotate-90' : 'rotate-0'}
                        ${disabled ? 'text-neutral-300' : iconColor}
                    `}
                    onClick={handleSearch}
                />

                {open && (
                    <ul className="absolute z-50 w-full mt-1.5 py-1 bg-white rounded-lg shadow-[0_6px_16px_rgba(0,0,0,0.12)] max-h-[180px] overflow-y-auto border border-neutral-100">
                        {filteredOptions.length === 0 && (<li className="px-3.5 py-2.5 text-sm text-neutral-400">No results</li>)}
                        {filteredOptions.map(option => (
                            <li
                                key={option.value}
                                role="option"
                                className="px-3.5 py-2.5 text-sm cursor-pointer transition-colors duration-200 mx-1 rounded-lg bg-white text-neutral-900 hover:bg-neutral-100"
                                onMouseDown={() => handleSelect(option)}
                            >
                                {option.label}
                            </li>
                        ))}
                    </ul>
                )}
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