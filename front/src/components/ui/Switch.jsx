import React from 'react';

export default function Switch({
    variant   = "ios",           //{ ios, material, custom }
    size      = "m",             //{ m, s }
    disabled  = false,           //{ true, false }
    className = "",              //{ Allow extra classes override }
    value,                       //{ the value of this Switch }
    selected,                    //{ the currently selected value in the group }
    onClick,                     //{ function to call when Switch is clicked }
    children,                    //{ the text or inner content }
}) {
    // Determine checked state
    const isChecked = selected === value || selected === true;

    // 1. Label Wrapper
    const labelClasses = `
        group relative inline-flex items-center gap-[5px] align-middle
        ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
        ${className}
    `;

    // 2. Track Base Styles (Background, Borders, Transition)
    // Note: We use arbitrary values for colors to match the specific "gray-6" (#D1D1D6) look if strictly needed,
    // but here I mapped them to your theme's neutral palette.
    const trackBase = "relative transition-colors duration-300 ease-out border-none";
    
    const trackColors = `
        bg-neutral-300 
        ${!disabled && 'group-hover:bg-neutral-400'}
        ${isChecked ? 'bg-primary-400' : ''}
        ${!disabled && isChecked ? 'group-hover:bg-primary-500' : ''}
        ${disabled ? 'bg-neutral-100' : ''}
    `;

    // 3. Thumb Base Styles (The moving circle/square)
    const thumbBase = "absolute bg-white transition-transform duration-300 ease-out shadow-sm";
    const thumbColors = disabled ? "bg-neutral-200 shadow-none" : "bg-white";

    // 4. Variant Configuration
    // This object maps your CSS logic (width/height/translate) to Tailwind utility classes
    const config = {
        ios: {
            track: {
                m: "w-[48px] h-[24px] rounded-full",
                s: "w-[40px] h-[20px] rounded-full"
            },
            thumb: {
                m: "w-[20px] h-[20px] rounded-full",
                s: "w-[16px] h-[16px] rounded-full"
            },
            translate: {
                m: isChecked ? "translate-x-[26px] translate-y-[2px]" : "translate-x-[2px] translate-y-[2px]",
                s: isChecked ? "translate-x-[22px] translate-y-[2px]" : "translate-x-[2px] translate-y-[2px]"
            }
        },
        custom: {
            track: {
                m: "w-[48px] h-[24px] rounded-[8px]",
                s: "w-[40px] h-[20px] rounded-[8px]"
            },
            thumb: {
                m: "w-[16px] h-[16px] rounded-full", // CSS had 100px radius on ::after base
                s: "w-[12px] h-[12px] rounded-full"
            },
            translate: {
                m: isChecked ? "translate-x-[28px] translate-y-[4px]" : "translate-x-[4px] translate-y-[4px]",
                s: isChecked ? "translate-x-[24px] translate-y-[4px]" : "translate-x-[4px] translate-y-[4px]"
            }
        },
        material: {
            track: {
                m: "w-[48px] h-[12px] rounded-full",
                s: "w-[40px] h-[8px] rounded-full"
            },
            thumb: {
                // Material thumb has specific shadows from your CSS
                m: "w-[20px] h-[20px] rounded-full shadow-[0px_2px_8px_rgba(0,0,0,0.16)]",
                s: "w-[16px] h-[16px] rounded-full shadow-[0px_2px_8px_rgba(0,0,0,0.16)]"
            },
            translate: {
                // Material has negative Y translate to "float" above the thin track
                m: isChecked ? "translate-x-[28.5px] -translate-y-[4px]" : "translate-x-[-0.5px] -translate-y-[4px]",
                s: isChecked ? "translate-x-[24.5px] -translate-y-[4px]" : "translate-x-[-0.5px] -translate-y-[4px]"
            }
        }
    };

    // 5. Compute Final Classes
    const activeVariant = config[variant] || config.ios;
    const trackSize = activeVariant.track[size];
    const thumbSize = activeVariant.thumb[size];
    const thumbTranslate = activeVariant.translate[size];

    return (
        <label className={labelClasses}>
            <input 
                type="checkbox" 
                className="peer sr-only" 
                disabled={disabled} 
                checked={isChecked} 
                onChange={onClick ? (e) => onClick(e) : undefined}
                value={value}
            />

            {/* Track */}
            <div className={`${trackBase} ${trackColors} ${trackSize}`}>
                {/* Thumb */}
                <div className={`${thumbBase} ${thumbColors} ${thumbSize} ${thumbTranslate}`}></div>
            </div>

            {/* Label Text */}
            {children && (
                <div className={`select-none text-[14px] ${disabled ? 'text-neutral-300' : 'text-neutral-900'}`}>
                    {children}
                </div>
            )}
        </label>
    );
}