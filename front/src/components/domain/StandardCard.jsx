import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
    ChartLine,
    Layers,
    MoreVertical,
    Pencil,
    Trash2,
    Power,
    PowerOff,
    TrendingUp,
    TrendingDown,
    SignalLow,
    SignalMedium,
    SignalHigh,
} from "lucide-react";

// 1. CONSTANTS & CONFIG
const getStyles = () => {
    const base = "transition-colors duration-300";
    return {
        nameHover: `${base} text-gray-800    group-hover:text-primary-500 `,
        codeHover: `${base} text-gray-400    group-hover:text-gray-600    `,
        weightHoverUp: `${base} text-emerald-500 `,
        weightHoverDown: `${base} text-rose-500    `,
        capacityHover: `${base} text-violet-500  `,
        indicatorHover: `${base} text-blue-500    `,
        maturityLow: `${base} text-orange-500  `,
        maturityMedium: `${base} text-yellow-500  `,
        maturityHigh: `${base} text-lime-500    `,
    };
};

export default function StandardCard({
    name = "رؤية مصر 2030",
    code = "CRIT-001",
    weight = 0.5,
    description = "تحقيق الرؤية والأهداف الاستراتيجية الوطنية ",
    maturity_level = "MEDIUM",
    isActive = true,
    number_of_indicators = 0,
    number_of_capacities = 0,
    className = "",
    onEdit,
    onToggleStatus,
    onDelete,
}) {
    // 2. STATES & REFS
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);

    // 3. DERIVED ASSETS
    const { t: _ } = useTranslation();
    const professionalLevel = _(`maturity_${maturity_level?.toLowerCase()}`, {
        defaultValue: _("undefined"),
    });
    const styles = getStyles();

    const StatusToggleIcon = isActive ? PowerOff : Power;
    const statusToggleColor = isActive ? "text-red-500" : "text-green-500";
    const MaturityIcon =
        maturity_level === "LOW"
            ? SignalLow
            : maturity_level === "MEDIUM"
              ? SignalMedium
              : SignalHigh;
    const maturityStyle =
        maturity_level === "LOW"
            ? styles.maturityLow
            : maturity_level === "MEDIUM"
              ? styles.maturityMedium
              : styles.maturityHigh;
    const WeightIcon = weight >= 0.5 ? TrendingUp : TrendingDown;
    const weightStyle = weight >= 0.5 ? styles.weightHoverUp : styles.weightHoverDown;

    // 4. EFFECTS
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div
            className={`group bg-white rounded-2xl ring ring-brand-border p-6 flex flex-col min-h-[250px] transition-all duration-300 ease-out shadow-sm hover:shadow-xl hover:-translate-y-2 border-t-3 border-t-transparent hover:border-t-primary-500 dark:shadow-none ${className}`}
        >
            {/* Header: Code & Status & Actions */}
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    {/* Status Indicator */}
                    <div className="relative flex h-2 w-2">
                        {isActive ? (
                            <>
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </>
                        ) : (
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        )}
                    </div>

                    {/* Code */}
                    <span
                        className={`text-[10px] font-mono uppercase tracking-widest leading-none py-1 ${styles.codeHover}`}
                    >
                        {code}
                    </span>
                </div>

                {/* Left Side: Actions Menu */}
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className={`transition-colors ${showMenu ? "text-gray-900" : "text-gray-400 hover:text-gray-700"}`}
                    >
                        <MoreVertical size={18} />
                    </button>

                    {/* ... Menu items code ... */}
                    {showMenu && (
                        <div className="absolute end-0 mt-2 w-36 bg-brand-bg-window rounded-xl shadow-lg border border-gray-100 z-50 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100 origin-top-left">
                            <button
                                onClick={() => {
                                    onEdit();
                                    setShowMenu(false);
                                }}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-gray-300/50 transition-colors"
                            >
                                <Pencil size={14} className="text-blue-500" />
                                <span>{_("edit")}</span>
                            </button>

                            {/* Dynamic Toggle Button */}
                            <button
                                onClick={() => {
                                    onToggleStatus();
                                    setShowMenu(false);
                                }}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-gray-300/50 transition-colors"
                            >
                                <StatusToggleIcon size={14} className={statusToggleColor} />
                                <span>
                                    {isActive ? _("deactivate_standard") : _("activate_standard")}
                                </span>
                            </button>

                            <div className="h-[1px] bg-gray-200 my-1"></div>

                            <button
                                onClick={() => {
                                    onDelete();
                                    setShowMenu(false);
                                }}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-red-500 hover:bg-red-200/50 transition-colors"
                            >
                                <Trash2 size={14} className="text-red-500" />
                                <span>{_("delete")}</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="flex-grow text-start mb-4">
                <h3
                    className={`text-lg font-bold mb-2 transition-colors duration-300 ${styles.nameHover}`}
                >
                    {name}
                </h3>
                <p
                    className={`text-xs leading-relaxed break-words overflow-hidden ${styles.codeHover}`}
                >
                    {description}
                </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent w-full mb-4"></div>

            {/* Footer: Stats Grid */}
            <div className="grid grid-cols-2 gap-y-3 gap-x-3">
                <div className="flex items-center gap-1.5 min-w-0">
                    <Layers size={15} className={`${styles.capacityHover} shrink-0`} />
                    <span
                        className={`text-[11px] ${styles.capacityHover} flex items-center gap-1 whitespace-nowrap`}
                    >
                        {_("capabilities_count")}:{" "}
                        <strong className={`${styles.capacityHover}`}>
                            {number_of_capacities}
                        </strong>
                    </span>
                </div>

                <div className="flex items-center gap-1.5 min-w-0">
                    <ChartLine size={15} className={`${styles.indicatorHover} shrink-0`} />
                    <span
                        className={`text-[11px] ${styles.indicatorHover} flex items-center gap-1 whitespace-nowrap`}
                    >
                        {_("indicators_count")}:{" "}
                        <strong className={`${styles.indicatorHover}`}>
                            {number_of_indicators}
                        </strong>
                    </span>
                </div>

                <div className="flex items-center gap-1.5 min-w-0">
                    <WeightIcon size={15} className={`shrink-0 ${weightStyle}`} />
                    <span
                        className={`text-[11px] ${weightStyle} flex items-center gap-1 whitespace-nowrap`}
                    >
                        {_("priority")}: <strong className={`${weightStyle}`}>{weight}</strong>
                    </span>
                </div>

                <div className="flex items-center gap-1.5 min-w-0">
                    <div className="relative flex items-center justify-center shrink-0 w-3.5 h-5">
                        <SignalHigh size={15} className="text-gray-300 absolute" />
                        <MaturityIcon size={15} className={`${maturityStyle} absolute z-10`} />
                    </div>
                    <span
                        className={`text-[11px] ${maturityStyle} flex items-center gap-1 whitespace-nowrap`}
                    >
                        {_("maturity")}:{" "}
                        <strong className={`${maturityStyle}`}>{professionalLevel}</strong>
                    </span>
                </div>
            </div>
        </div>
    );
}
