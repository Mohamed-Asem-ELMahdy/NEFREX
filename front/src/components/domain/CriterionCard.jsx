import Button from "../ui/Button";
import { MoveLeft } from "lucide-react";

const getMaturity = (x) => {
    switch (x) {
        case "HIGH":
            return "عالي";
        case "MEDIUM":
            return "متوسط";
        default:
            return "منخفض";
    }
};

export default function CriterionCard({
    code = "CRIT-0000",
    name = "اسم المعيار",
    // TODO: Reserved for future use
    // performance = 0,
    // trend = "neutral",
    maturity_level = "LOW",
    onView,
}) {
    // const trendStyle = getTrendStyles(trend);

    return (
        <div className="bg-white rounded-md p-5 shadow-sm border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
                <span className="bg-slate-50 text-slate-500 text-[12px] font-bold px-3 py-1.5 rounded-md tracking-wider uppercase border border-slate-100">
                    {code}
                </span>
            </div>

            <div className="text-center mt-1 flex-1 flex flex-col items-center">
                <h3 className="text-[1.1rem] font-bold text-slate-800 mb-4 leading-snug min-h-[3rem] flex items-center justify-center">
                    {name}
                </h3>

                {/* Performance Indicator Row */}
                {/* <div className="flex items-center justify-center gap-3 mb-6 w-full">
          <span className="text-sm font-bold text-slate-400">الأداء العام</span>
          
          <div className={cn("flex items-center gap-1.5 font-bold text-sm px-3 py-1 rounded-full transition-colors", trendStyle)}>
            <span dir="ltr" className="leading-none mt-[1px]">{performance}%</span>
            
            {trend === "down" && <TrendingDown size={16} strokeWidth={2.5} />}
            {trend === "up" && <TrendingUp size={16} strokeWidth={2.5} />}
            {trend === "neutral" && <Minus size={16} strokeWidth={2.5} />}
          </div>
        </div> */}

                <div className="bg-slate-50/80 border border-slate-100 rounded-md py-3 px-4 mb-6 w-full transition-colors group-hover:bg-blue-50/30 group-hover:border-blue-100">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 font-medium">مستوى النضج</span>
                        <span
                            className={`font-bold px-3 py-0.5 rounded-s shadow-sm border border-slate-100 ${
                                maturity_level === "HIGH"
                                    ? "bg-green-100 text-green-700"
                                    : maturity_level === "MEDIUM"
                                      ? "bg-yellow-100 text-yellow-700"
                                      : "bg-red-50 text-red-600"
                            }`}
                        >
                            {getMaturity(maturity_level)}
                        </span>
                    </div>
                </div>
            </div>

            <Button
                mode="default"
                variant="primary"
                size="md"
                shape="radius"
                icon={MoveLeft}
                icon_pos="right"
                onClick={onView}
            >
                عرض التفاصيل
            </Button>
        </div>
    );
}
