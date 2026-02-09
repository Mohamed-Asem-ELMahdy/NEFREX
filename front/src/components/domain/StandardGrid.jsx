import React  from "react";
import StandardCard from "./StandardCard";
import { Loader2, AlertCircle } from "lucide-react";

export default function StandardGrid({ data, loading, error, onEdit, onToggleActive }) {

    // 1. Loading State UI
    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-64 text-slate-400 gap-3">
                <Loader2 className="animate-spin text-brand-accent" size={32} />
                <p className="text-sm font-medium">جاري تحميل البيانات...</p>
            </div>
        );
    }

    // 2. Error State UI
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
    
    // 3. Initial Bootstrapping (Safety Net)
    // If loading is false but data is still null, it means we haven't successfully 
    // reached the 'setStandards(resultData)' line yet. Stay blank.
    if (data === null) return null;
    
    // 3. Success State but no data to show
    const activeStandards = (data || [])
                                .sort((a, b) => {
                                    // 1. Primary Sort: By Weight (Descending)
                                    if (b.weight !== a.weight) {
                                        return b.weight - a.weight;
                                    }
                                    // 2. Secondary Sort: By Name (Alphabetical)
                                    // localeCompare handles Arabic/English strings correctly
                                    return a.name.localeCompare(b.name, 'ar'); 
                                });

    if (activeStandards.length === 0) {
        return <div className="text-center py-20 text-gray-400 animate-in fade-in duration-500">لا توجد معايير للعرض حالياً.</div>;
    }

    // 5. Success State with data (The Grid)
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {activeStandards.map((item, index) => ( 
                <div 
                    key={item.code} 
                    className="animate-card" 
                    style={{ animationDelay: `${index * 80}ms` }}>
                    <StandardCard 
                        code={item.code}
                        name={item.name}
                        weight={item.weight}
                        maturity_level={item.maturity_level} 
                        description={item.description}
                        isActive={item.is_active}
                        number_of_capacities={item.capability_count}
                        number_of_indicators={0}
                        onEdit={() => onEdit(item)} 
                        onToggleActive={() => onToggleActive(item)}
                    />
                </div>
            ))}
        </div>
    );
}