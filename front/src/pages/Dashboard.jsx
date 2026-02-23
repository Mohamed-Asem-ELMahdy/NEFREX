import React from "react";
import { Users, TrendingUp, CheckCircle, AlertCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import StatCard from "../components/domain/StatCard";
import CriteriaGrid from "../components/domain/CriteriaGrid";
import ActivityLog from "../components/domain/ActivityLog";

export default function Dashboard() {
    const { t: _ } = useTranslation();
    return (
        <div className="space-y-6">
            {/* 1. Stats Cards (Row 1) */}
            {/* <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="إجمالي المستخدمين"
            value="1,234"
            icon={Users}
            trend="up"
            trendValue="+12%"
            colorClass="text-blue-600"
          />
          <StatCard
            title="معدل الأداء"
            value="85%"
            icon={TrendingUp}
            trend="up"
            trendValue="+5%"
            colorClass="text-green-600"
          />
          <StatCard
            title="المتطلبات المكتملة"
            value="156"
            icon={CheckCircle}
            trend="neutral"
            trendValue="0%"
            colorClass="text-emerald-600"
          />
          <StatCard
            title="التنبيهات النشطة"
            value="8"
            icon={AlertCircle}
            trend="down"
            trendValue="-3%"
            colorClass="text-red-600"
          />
        </div>
      </section> */}

            {/* 2. Criterion Scorecards (Row 2) */}
            <section>
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-slate-800">
                        {_("criteria_performance")}
                    </h2>

                    {/* The grid handles the data fetching and mapping internally */}
                    <CriteriaGrid />
                </div>
            </section>

            <section>{/* <ActivityLog/> */}</section>
        </div>
    );
}
