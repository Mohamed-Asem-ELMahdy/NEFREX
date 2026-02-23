import { Measurement } from "@/types/Measurement";
import { Pencil, Trash, Archive, PowerOff, Power, MoreVertical } from "lucide-react";
import { useToggle } from "@/hooks/useToggle";
import { MeasurementCommands } from "@/commands/measurementComands";
import { useTranslation } from "react-i18next";
const statusColors = {
    active: { dot: "bg-green-500", text: "text-green-700" },
    inactive: { dot: "bg-red-500", text: "text-red-700" },
    archived: { dot: "bg-yellow-500", text: "text-yellow-700" },
};

interface CardProps {
    measurement: Measurement;
    onAction: (actionType: MeasurementCommands, measurement: Measurement) => void;
}

const ACTION_BUTTONS = {
    edit: {
        icon: Pencil,
        variant: "secondary",
        text: "edit",
        className: "text-blue-500",
    },
    deactivate: {
        icon: PowerOff,
        variant: "warning",
        text: "deactivate_measurement",
        className: "text-red-500",
    },
    activate: {
        icon: Power,
        variant: "success",
        text: "activate_measurement",
        className: "text-emerald-500",
    },
    delete: {
        icon: Trash,
        variant: "danger",
        text: "delete_measurement",
        className: "text-red-500",
    },
    /*
    view: {
        icon: Eye,
        variant: "secondary",
        text: "View",
        className: ""
    },
    */
} as const;
const getStyles = () => {
    const base = "transition-colors duration-300";
    return {
        nameHover: `${base} text-gray-800    group-hover:text-blue-700`,
        codeHover: `${base} text-gray-400    group-hover:text-gray-600`,
        weightHoverUp: `${base} text-emerald-600 group-hover:text-emerald-500`,
        weightHoverDown: `${base} text-rose-600    group-hover:text-rose-500`,
        maturityLow: `${base} text-orange-600  group-hover:text-orange-500`,
        maturityMedium: `${base} text-yellow-600  group-hover:text-yellow-500`,
        maturityHigh: `${base} text-lime-600    group-hover:text-lime-500`,
    };
};

export default function MeasurementCard({ measurement, onAction }: CardProps) {
    const { t: _ } = useTranslation();
    const editMenu = useToggle();
    const getAvailableButtons = (status: string) => {
        if (status === "active") {
            return ["edit", "deactivate", "delete"];
        }
        return ["edit", "activate", "delete"];
    };
    const styles = getStyles();
    return (
        <div
            className={`group bg-white rounded-2xl border border-gray-100 p-6 flex flex-col min-h-[150px] transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-2 border-t-2 border-t-transparent hover:border-t-blue-700`}
        >
            {/* Header: Status & Actions */}
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    {/* Status Indicator */}
                    <div className="relative flex h-2 w-2">
                        {measurement.status === "active" ? (
                            <>
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </>
                        ) : (
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        )}
                    </div>

                    {/* Status */}
                    <span
                        className={`text-[10px] font-mono uppercase tracking-widest leading-none py-1 ${styles.codeHover}`}
                    >
                        {measurement.status === "active"
                            ? _("status_active")
                            : measurement.status === "inactive"
                              ? _("status_inactive")
                              : measurement.status}
                    </span>
                </div>
                {/* Left Side: Actions Menu */}
                <div className="relative">
                    <button
                        onClick={() => editMenu.toggle()}
                        className={`transition-colors ${editMenu.isOpen ? "text-gray-900" : "text-gray-300 hover:text-gray-600"} `}
                    >
                        <MoreVertical size={18} />
                    </button>

                    {/* ... Menu items code ... */}
                    {editMenu.isOpen && (
                        <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-gray-100 z-50 py-1 overflow-hidden animate-in fade-in zoom-in-95 duration-100 origin-top-left">
                            {getAvailableButtons(measurement.status).map((actionType) => {
                                const { text, ...buttonConfig } =
                                    ACTION_BUTTONS[actionType as keyof typeof ACTION_BUTTONS];
                                return (
                                    <button
                                        key={actionType}
                                        onClick={() => {
                                            onAction(
                                                actionType as MeasurementCommands,
                                                measurement
                                            );
                                            editMenu.close();
                                        }}
                                        className={`w-full flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-gray-50 transition-colors `}
                                    >
                                        <buttonConfig.icon
                                            size={14}
                                            className={buttonConfig.className}
                                        />
                                        <span>{_(text)}</span>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
            <div className="flex flex-col items-left justify-center">
                <h2 className="text-lg font-semibold mb-2 text-slate-800">{measurement.name}</h2>
                <p className="text-slate-600 mb-2 min-h-[1.5rem] truncate">{measurement.type}</p>
                <div
                    className={`flex items-center gap-2 ${statusColors[measurement.status].text}`}
                ></div>
            </div>
        </div>
    );
}
