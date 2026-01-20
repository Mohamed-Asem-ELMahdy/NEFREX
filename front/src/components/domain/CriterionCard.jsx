import React from "react";
import { Flag, TrendingDown, TrendingUp, Minus } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function CriterionCard({ 
  code = "CR-00", 
  title = "اسم المعيار", 
  performance = 0, 
  trend = "neutral", // 'up' | 'down' | 'neutral'
  maturityLabel = "غير محدد",
  onView 
}) {
  
  // Helper to determine color styles based on trend
  const getTrendStyles = (t) => {
    switch(t) {
      case "up": return "text-green-600 bg-green-50";
      case "down": return "text-red-500 bg-red-50";
      default: return "text-slate-500 bg-slate-100";
    }
  };

  const trendStyle = getTrendStyles(trend);

  return (
    <div className="bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full">
      
      {/* 1. Header Row */}
      {/* Flex row in RTL: First Item = Right, Last Item = Left */}
      <div className="flex justify-between items-start mb-4">
        
        {/* Icon Container (Right side in RTL) */}
        <div className="bg-blue-50/80 text-blue-600 p-3.5 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm shadow-blue-100">
          <Flag size={22} fill="currentColor" className="opacity-100" />
        </div>

        {/* Code Badge (Left side in RTL) */}
        <span className="bg-slate-50 text-slate-500 text-[12px] font-bold px-3 py-1.5 rounded-lg tracking-wider uppercase border border-slate-100">
          {code}
        </span>
      </div>

      {/* 2. Content Body (Flex-1 pushes button to bottom) */}
      <div className="text-center mt-1 flex-1 flex flex-col items-center">
        
        {/* Title */}
        <h3 className="text-[1.1rem] font-bold text-slate-800 mb-4 leading-snug min-h-[3rem] flex items-center justify-center">
          {title}
        </h3>

        {/* Performance Indicator Row */}
        <div className="flex items-center justify-center gap-3 mb-6 w-full">
          <span className="text-sm font-bold text-slate-400">الأداء العام</span>
          
          <div className={cn("flex items-center gap-1.5 font-bold text-sm px-3 py-1 rounded-full transition-colors", trendStyle)}>
            {/* LTR span ensures % sits correctly next to number */}
            <span dir="ltr" className="leading-none mt-[1px]">{performance}%</span>
            
            {trend === "down" && <TrendingDown size={16} strokeWidth={2.5} />}
            {trend === "up" && <TrendingUp size={16} strokeWidth={2.5} />}
            {trend === "neutral" && <Minus size={16} strokeWidth={2.5} />}
          </div>
        </div>

        {/* Maturity Level Box */}
        <div className="bg-slate-50/80 border border-slate-100 rounded-xl py-3 px-4 mb-6 w-full transition-colors group-hover:bg-blue-50/30 group-hover:border-blue-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500 font-medium">مستوى النضج</span>
            <span className="font-bold text-blue-600 bg-white px-3 py-0.5 rounded-md shadow-sm border border-slate-100">
              {maturityLabel}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Action Button (Pinned to bottom) */}
      <button 
        onClick={onView}
        className="w-full bg-[#f1f5f9] hover:bg-brand-accent hover:text-white text-slate-600 font-bold py-3.5 rounded-xl text-sm transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer"
      >
        <span>عرض التفاصيل</span>
        {/* Arrow moves on hover */}
        <span className="group-hover/btn:-translate-x-1 transition-transform duration-300 rtl:rotate-180">
          ←
        </span>
      </button>
    </div>
  );
}