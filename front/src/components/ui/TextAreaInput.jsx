import React, { useRef } from 'react';
import { 
    XCircle, Info, CircleAlert, CheckCircle, TriangleAlert 
} from 'lucide-react';

const icons = { default: Info, error: CircleAlert, success: CheckCircle, warning: TriangleAlert };

export default function TextAreaInput({
    size = "l",
    shape = "rectangle",
    placeholder = "placeholder",
    disabled = false,
    maxLength = 10000,
    value,
    state = "default",
    message,
    onChange,
    onBlur,
    className = ""
}) {
    const inputRef = useRef(null);
    const StateIcon = icons[state] || icons.default;

    const wrapperClasses = `relative w-fit group ${className}`;
    const inputBase = "w-[237px] resize-none overflow-hidden transition-all duration-300 ease-out outline-none font-sans font-normal placeholder-neutral-300 disabled:placeholder-neutral-200 disabled:bg-neutral-100 disabled:text-neutral-300 disabled:border-neutral-200 disabled:cursor-not-allowed";
    
    // TextArea specific heights from CSS
    const sizes = {
        l: "h-[100px] text-[13px] px-3 py-1.5 pr-8",
        m: "h-[80px] text-[13px] px-3 py-1.5 pr-8",
        s: "h-[60px] text-[12px] px-3 py-1.5 pr-8",
    }[size];

    const shapes = { rectangle: "rounded", circle: "rounded-[20px]" }[shape];
    const states = {
        default: "bg-white border border-neutral-200 text-neutral-900 hover:border-primary-500 focus:border-primary-500 focus:bg-primary-50 focus:ring-2 focus:ring-primary-100",
        error: "bg-white border border-red-500 text-red-500 hover:bg-red-50 hover:text-neutral-900 focus:bg-red-50 focus:text-neutral-900",
        warning: "bg-white border border-yellow-500 text-yellow-500 hover:bg-yellow-50 hover:text-neutral-900 focus:bg-yellow-50 focus:text-neutral-900",
        success: "bg-white border border-green-500 text-green-500 hover:bg-green-50 hover:text-neutral-900 focus:bg-green-50 focus:text-neutral-900",
    }[state];

    const msgColors = { default: "text-neutral-500", error: "text-red-500", warning: "text-yellow-500", success: "text-green-600" }[disabled ? 'default' : state];

    const handleClear = (e) => {
        e.preventDefault();
        if (onChange) onChange({ target: { value: "" } });
        if (inputRef.current) inputRef.current.focus();
    };

    return (
        <div className={wrapperClasses}>
            <div className="relative">
                <textarea
                    className={`${inputBase} ${sizes} ${shapes} ${states}`}
                    placeholder={placeholder}
                    disabled={disabled}
                    value={value}
                    ref={inputRef}
                    onBlur={onBlur}
                    onChange={onChange}
                    maxLength={maxLength}
                />
                
                {!disabled && value && (
                    <XCircle
                        className={`
                            absolute right-2 top-3 w-4 h-4 cursor-pointer text-neutral-400 hover:text-neutral-600
                            opacity-0 pointer-events-none group-hover:opacity-100 group-focus-within:opacity-100 group-hover:pointer-events-auto
                            transition-opacity duration-200
                        `}
                        onMouseDown={handleClear}
                    />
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