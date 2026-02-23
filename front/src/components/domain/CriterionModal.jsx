import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { X, Edit, Loader2, AlertCircle } from "lucide-react";
import Button from "../ui/Button";

const fetchCriterionDetails = async ({ queryKey }) => {
    const [_, code] = queryKey;
    const res = await fetch(`/api/v1/criteria/criterion/${code}/`);
    if (!res.ok) throw new Error("Network response was not ok");
    return res.json();
};

export default function CriterionModal({ code, onClose, onEdit }) {
    const { t: _ } = useTranslation();
    const { data, isLoading, isError } = useQuery({
        queryKey: ["criterion", code],
        queryFn: fetchCriterionDetails,
        enabled: !!code,
    });

    return (
        // 1. Backdrop (Overlay)
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            {/* 2. Modal Window */}
            <div className="bg-white w-full max-w-full sm:max-w-2xl rounded-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh] mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                    <h2 className="text-lg font-bold text-slate-800">
                        {_("criterion_details")}{" "}
                        <span className="text-brand-accent mx-2 text-sm bg-blue-50 px-2 py-1 rounded border border-blue-100">
                            {code}
                        </span>
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-full transition-colors cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body (Scrollable) */}
                <div className="p-6 overflow-y-auto flex-1">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center py-12 text-slate-400 gap-3">
                            <Loader2 className="animate-spin" size={32} />
                            <p>{_("loading_details")}</p>
                        </div>
                    )}

                    {isError && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-3">
                            <AlertCircle size={24} />
                            <p>{_("error_loading_details")}</p>
                        </div>
                    )}

                    {data && (
                        <div className="space-y-6">
                            {/* Top Section: Name & Description */}
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                                    {_("criterion_name")}
                                </label>
                                <h3 className="text-xl font-bold text-slate-800 mb-3">
                                    {data.name}
                                </h3>
                                <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-md border border-slate-100 text-sm break-words">
                                    {data.description || _("no_description")}
                                </p>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="border border-slate-100 rounded-md p-4">
                                    <span className="text-slate-500 text-sm block mb-1">
                                        {_("priority")}
                                    </span>
                                    <span className="font-bold text-slate-800 text-lg">
                                        {data.weight || 0}
                                    </span>
                                </div>
                                <div className="border border-slate-100 rounded-md p-4">
                                    <span className="text-slate-500 text-sm block mb-1">
                                        {_("maturity_level")}
                                    </span>
                                    <span
                                        className={`font-bold px-2 py-0.5 rounded text-sm inline-block 
                                        ${
                                            data.maturity_level === "HIGH"
                                                ? "bg-green-100 text-green-700"
                                                : data.maturity_level === "MEDIUM"
                                                  ? "bg-yellow-100 text-yellow-700"
                                                  : "bg-red-50 text-red-600"
                                        }`}
                                    >
                                        {data.maturity_level === "HIGH"
                                            ? _("HIGH")
                                            : data.maturity_level === "MEDIUM"
                                              ? _("MEDIUM")
                                              : _("LOW")}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer (Actions) */}
                <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-3">
                    <Button variant="secondary" size="md" shape="radius" onClick={onClose}>
                        {_("close")}
                    </Button>

                    <Button
                        onClick={() => onEdit(code)}
                        variant="primary"
                        size="md"
                        shape="radius"
                        icon={Edit}
                    >
                        {_("edit")}
                    </Button>
                </div>
            </div>
        </div>
    );
}
