import React from "react";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const StatCard = ({ title, value, icon: Icon, trend, trendValue, colorClass }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className={cn("p-3 rounded-xl bg-slate-50 text-brand-text-muted", colorClass)}>
          <Icon size={24} />
        </div>
        {trend && (
          <div className={cn(
            "flex items-center text-xs font-bold px-2 py-1 rounded-full",
            trend === "up" ? "bg-green-50 text-green-600" : 
            trend === "down" ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-500"
          )}>
            {trend === "up" && <ArrowUpRight size={14} className="me-1" />}
            {trend === "down" && <ArrowDownRight size={14} className="me-1" />}
            {trend === "neutral" && <Minus size={14} className="me-1" />}
            <span>{trendValue}</span>
          </div>
        )}
      </div>
      
      <div>
        <p className="text-sm text-brand-text-muted font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-brand-text-main">{value}</h3>
      </div>
    </div>
  );
};