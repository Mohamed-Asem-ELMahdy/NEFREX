import { useState, useEffect } from "react";

// 1. CONSTANTS & CONFIG (Numeric offsets for clean math)
const TRACK_BASE = "relative transition-all duration-300 ease-out border-none";
const THUMB_BASE = "absolute transition-transform duration-300 ease-out top-0";

const CONFIG = {
    ios: {
        track: { m: "w-[48px] h-[24px] rounded-full", s: "w-[40px] h-[20px] rounded-full" },
        thumb: { m: "w-[20px] h-[20px] rounded-full", s: "w-[16px] h-[16px] rounded-full" },
        offsets: {
            m: { y: 2, start: 26, end: 2 },
            s: { y: 2, start: 22, end: 2 },
        },
    },
    custom: {
        track: { m: "w-[48px] h-[24px] rounded-[8px]", s: "w-[40px] h-[20px] rounded-[8px]" },
        thumb: { m: "w-[16px] h-[16px] rounded-full", s: "w-[12px] h-[12px] rounded-full" },
        offsets: {
            m: { y: 4, start: 28, end: 4 },
            s: { y: 4, start: 24, end: 4 },
        },
    },
    material: {
        track: { m: "w-[48px] h-[12px] rounded-full", s: "w-[40px] h-[8px] rounded-full" },
        thumb: {
            m: "w-[20px] h-[20px] rounded-full shadow-md",
            s: "w-[16px] h-[16px] rounded-full shadow-md",
        },
        offsets: {
            m: { y: -4, start: 28.5, end: -0.5 },
            s: { y: -4, start: 24.5, end: -0.5 },
        },
    },
};

export default function Switch({
    variant = "ios",
    size = "m",
    disabled = false,
    className = "",
    value,
    selected,
    onClick,
    children,
}) {
    const isChecked = selected === value;

    // 2. THE MAGIC: Observe direction changes instantly
    const [dir, setDir] = useState(
        typeof document !== "undefined" ? document.documentElement.dir : "ltr"
    );

    useEffect(() => {
        const observer = new MutationObserver(() => {
            setDir(document.documentElement.dir);
        });

        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });
        return () => observer.disconnect();
    }, []);

    const activeVariant = CONFIG[variant] || CONFIG.ios;
    const { y, start, end } = activeVariant.offsets[size];

    // 3. LOGICAL MATH
    // In LTR: move right (+) | In RTL: move left (-)
    const xPos = isChecked ? end : start;
    const translateX = dir === "rtl" ? -xPos : xPos;

    const trackClasses = `
        ${TRACK_BASE} ${activeVariant.track[size]}
        ${disabled ? "bg-neutral-400" : isChecked ? "bg-primary-500 group-hover:bg-primary-400" : "bg-gray-400 group-hover:bg-gray-500"}
    `;

    return (
        <label
            className={`group inline-flex items-center gap-3 select-none align-middle ${disabled ? "opacity-60" : "cursor-pointer"} ${className}`}
        >
            {children && (
                <div
                    className={`text-[14px] ${disabled ? "text-neutral-500" : "text-neutral-900"}`}
                >
                    {children}
                </div>
            )}

            <input
                type="checkbox"
                className="sr-only"
                disabled={disabled}
                checked={isChecked}
                onChange={onClick}
            />

            <div className={trackClasses}>
                <div
                    className={`${THUMB_BASE} ${activeVariant.thumb[size]} start-0 ${disabled ? "bg-neutral-200" : "bg-white"}`}
                    style={{ transform: `translate3d(${translateX}px, ${y}px, 0)` }}
                />
            </div>
        </label>
    );
}
