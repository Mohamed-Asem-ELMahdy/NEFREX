import React, { useRef, useState } from 'react';
import { 
    Info, CircleAlert, CheckCircle, TriangleAlert, Eye, EyeOff 
} from 'lucide-react';

const icons = {
    default: Info,
    error: CircleAlert,
    success: CheckCircle,
    warning: TriangleAlert
};

export default function PasswordInput({
    size = "l",
    shape = "rectangle",
    placeholder = "placeholder",
    disabled = false,
    maxLength = 128,
    value,
    state = "default",
    message,
    onChange,
    onBlur,
    className = ""
}) {
    const inputRef = useRef(null);
    const [showPassword, setShowPassword] = useState(false);
    const StateIcon = icons[state] || icons.default;

    // --- Identical Styles to TextInput ---
    const wrapperClasses = `relative w-fit group ${className}`;
    const inputBase = "w-[237px] transition-all duration-300 ease-out outline-none font-sans font-normal placeholder-neutral-300 disabled:placeholder-neutral-200 disabled:bg-neutral-100 disabled:text-neutral-300 disabled:border-neutral-200 disabled:cursor-not-allowed";
    
    const sizes = {
        l: "h-10 text-[13px] px-3 pr-8",
        m: "h-[34px] text-[13px] px-3 pr-8",
        s: "h-[25px] text-[12px] px-3 pr-8",
    }[size];

    const shapes = { rectangle: "rounded", circle: "rounded-full" }[shape];
    
    const states = {
        default: "bg-white border border-neutral-200 text-neutral-900 hover:border-primary-500 focus:border-primary-500 focus:bg-primary-50 focus:ring-2 focus:ring-primary-100",
        error: "bg-white border border-red-500 text-red-500 hover:bg-red-50 hover:text-neutral-900 focus:bg-red-50 focus:text-neutral-900",
        warning: "bg-white border border-yellow-500 text-yellow-500 hover:bg-yellow-50 hover:text-neutral-900 focus:bg-yellow-50 focus:text-neutral-900",
        success: "bg-white border border-green-500 text-green-500 hover:bg-green-50 hover:text-neutral-900 focus:bg-green-50 focus:text-neutral-900",
    }[state];

    const msgColors = {
        default: "text-neutral-500",
        error: "text-red-500",
        warning: "text-yellow-500",
        success: "text-green-600",
    }[disabled ? 'default' : state];

    // --- Custom Password Logic ---
    const [realValue, setRealValue] = useState("");
    
    const handleChange = (e) => {
        const typed = e.target.value;
        const diff = typed.length - realValue.length;
        let updated = realValue;
        if (diff > 0) updated = realValue + typed.slice(-diff);
        else updated = realValue.slice(0, typed.length);
        
        setRealValue(updated);
        onChange({ target: { value: updated } });
    };

    const togglePasswordVisibility = (e) => {
        e.preventDefault();
        setShowPassword(prev => !prev);
        if (inputRef.current) inputRef.current.focus();
    };

    const displayedValue = showPassword ? value : "●".repeat(value?.length || 0);

    return (
        <div className={wrapperClasses}>
            <div className="relative">
                <input
                    type="text"
                    className={`${inputBase} ${sizes} ${shapes} ${states}`}
                    placeholder={placeholder}
                    disabled={disabled}
                    value={displayedValue}
                    ref={inputRef}
                    onBlur={onBlur}
                    onChange={handleChange}
                    maxLength={maxLength}
                />
                
                {/* Eye Icon */}
                {!disabled && (
                    <button
                        type="button"
                        onMouseDown={togglePasswordVisibility}
                        className={`
                            absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 outline-none
                            opacity-0 pointer-events-none group-hover:opacity-100 group-focus-within:opacity-100 group-hover:pointer-events-auto
                            transition-opacity duration-200
                        `}
                    >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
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