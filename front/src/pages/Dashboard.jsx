import React from "react";
import CriteriaGrid from "../components/domain/CriteriaGrid";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* 3. Criterion Scorecards (Row 2) */}
      <section>
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800">أداء المعايير</h2>

          {/* The grid handles the data fetching and mapping internally */}
          <CriteriaGrid />
        </div>
      </section>
    </div>
  );
}
