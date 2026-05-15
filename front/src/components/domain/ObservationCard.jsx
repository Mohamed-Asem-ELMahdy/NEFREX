import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { MoreVertical, Pencil, Trash2, Power, PowerOff, Loader } from "lucide-react";

// 1. CONSTANTS & CONFIG
const STATUS_CONFIG = {
    AC: { dot: "bg-green-500", ping: "bg-green-400", icon: Power, color: "text-green-500" },
    PN: { dot: "bg-amber-500", ping: "", icon: Loader, color: "text-amber-500" },
    NA: { dot: "bg-gray-400", ping: "", icon: PowerOff, color: "text-gray-500" },
};

// --- 2. REUSABLE SUB-COMPONENTS ---
const MenuBtn = ({ onClick, icon: Icon, text, color, isDelete }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-2 px-4 py-2.5 text-xs ${isDelete ? "text-red-500 hover:bg-red-200/50" : "text-gray-700 hover:bg-gray-300/50"} transition-colors`}
    >
        <Icon size={14} className={color} />
        <span>{text}</span>
    </button>
);

export default function ObservationCard({
    name = "عدد الطلاب",
    value = 120,
    description = "عدد الطلاب",
    status = "AC",
    className = "",
    onEdit,
    onToggleStatus,
    onDelete,
}) {
    // 3. STATES & REFS
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);

    // 4. DERIVED ASSETS
    const { t: _ } = useTranslation();

    const currentStatus = STATUS_CONFIG[status?.toUpperCase()] || STATUS_CONFIG.AC;
    const nextStatus = status === "AC" ? "NA" : "AC";

    // 5. EFFECTS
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
            className={`group bg-white rounded-2xl ring ring-brand-border p-6 flex flex-col h-full transition-all duration-300 ease-out shadow-sm hover:shadow-xl hover:-translate-y-2 border-t-3 border-t-transparent hover:border-t-primary-500 hover:ring-inset hover:ring-neutral-300/75 dark:shadow-none ${className}`}
        >
            {/* Header: Status & Actions */}
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    {/* Status Indicator */}
                    <div className="relative flex h-2 w-2">
                        {status === "AC" && (
                            <span
                                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${currentStatus.ping}`}
                            ></span>
                        )}
                        <span
                            className={`relative inline-flex rounded-full h-2 w-2 ${currentStatus.dot} stay`}
                        ></span>
                    </div>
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
                            {/* edit Button */}
                            <MenuBtn
                                onClick={() => {
                                    onEdit();
                                    setShowMenu(false);
                                }}
                                icon={Pencil}
                                text={_("edit")}
                                color="text-blue-500"
                                isDelete={false}
                            />
                            {/* Toggle Button */}
                            <MenuBtn
                                onClick={() => {
                                    onToggleStatus(nextStatus);
                                    setShowMenu(false);
                                }}
                                icon={STATUS_CONFIG[nextStatus].icon}
                                text={
                                    status === "AC"
                                        ? _("deactivate_capability")
                                        : _("activate_capability")
                                }
                                color={STATUS_CONFIG[nextStatus].color}
                                isDelete={false}
                            />
                            {/* Delete Button */}
                            <div className="h-[1px] bg-gray-200 my-1"></div>
                            <MenuBtn
                                onClick={() => {
                                    onDelete();
                                    setShowMenu(false);
                                }}
                                icon={Trash2}
                                text={_("delete")}
                                color="text-red-500"
                                isDelete={true}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="flex-grow text-start mb-4 transition-colors duration-300">
                <h3 className={`text-lg font-bold mb-2 text-gray-800 group-hover:text-primary-500`}>
                    {name}
                </h3>
                <h3 className={`text-lg font-bold mb-2 text-gray-800 group-hover:text-primary-500`}>
                    {value}
                </h3>
                <p
                    className={`text-xs leading-relaxed break-words overflow-hidden text-gray-400 group-hover:text-gray-600`}
                >
                    {description}
                </p>
            </div>
        </div>
    );
}
