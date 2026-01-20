import React, { useEffect, useState } from "react";
import CriterionCard from "./CriterionCard";
import { Loader2, AlertCircle } from "lucide-react";

export default function CriteriaGrid() {
  const [criteria, setCriteria] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch data from the API endpoint
    const loadData = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/data.json');
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();
        setCriteria(data);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("فشل في تحميل البيانات. يرجى المحاولة مرة أخرى.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // 3. Loading State UI
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-64 text-slate-400 gap-3">
        <Loader2 className="animate-spin text-brand-accent" size={32} />
        <p className="text-sm font-medium">جاري تحميل البيانات...</p>
      </div>
    );
  }

  // 4. Error State UI
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-red-500 bg-red-50/50 rounded-2xl border border-red-100">
        <AlertCircle size={32} className="mb-2" />
        <p>{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 text-sm underline hover:text-red-700"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  // 5. Success State (The Grid)
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {criteria.map((item) => (
        <CriterionCard 
          key={item.id}
          // Mapping backend fields (snake_case) to Component props (camelCase)
          code={item.code}
          title={item.name_ar}
          performance={item.score}
          trend={item.trend_direction}
          maturityLabel={item.maturity_level}
          onView={() => console.log(`Open Details for: ${item.code}`)}
        />
      ))}
    </div>
  );
}