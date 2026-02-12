import { useState, useMemo } from "react";
import CapabilityCard from "./CapabilityCard";
import Button         from "../ui/Button";
import { Loader2, AlertCircle, ChevronDown, Plus } from "lucide-react";

// 1. CONSTANTS & CONFIG (Static - Move outside component)
const getCountText = (count) => {
    if (count === 1)      return "قدرة واحدة";
    if (count === 2)      return "قدرتان";
    if (count < 11)       return `${count} قدرات`;
    return `${count} قدرة`; 
};

export default function CapabilityGrid({ data, loading, error, onEdit, onToggleActive, activeStandards, onAddLocal}) {

    // 2. STATES & REFS
    const [collapsedSections, setCollapsedSections] = useState({});

    // 3. DERIVED VALUES (Calculated every render)
    const groupedData = useMemo(() => {
        if (!data?.length || activeStandards.size === 0) return [];
        
        // 1. Single Pass: Filter and Group at the same time
        const groups = {};
        for (const item of data) {
            const criterionName = item.criterion.name;
            const criterionCode = item.criterion.code; 
            
            // Skip if not in active standards
            if (!activeStandards.has(criterionName)) continue;
            
            if (!groups[criterionName]) {
                groups[criterionName] = { 
                    name: criterionName, 
                    code: criterionCode, 
                    items: [] 
                };
            }
            groups[criterionName].items.push(item);
        }
        
        const result = Object.keys(groups)
            .sort((a, b) => a.localeCompare(b, 'ar'))
            .map(name => {
                const group = groups[name];
                const sortedItems = [...group.items].sort((a, b) => {
                    if (b.weight !== a.weight) return b.weight - a.weight;
                    return a.name.localeCompare(b.name, 'ar');
                });
                return { 
                    name: group.name, 
                    code: group.code, 
                    items: sortedItems 
                };
            });
        
        //console.log("Grouped Data Updated:", result);
        
        return result;
    }, [data, activeStandards]);

    // 4. HANDLERS
    const handleToggleSection = (name) => {
        setCollapsedSections(prev => ({...prev,[name]: !prev[name]}));
    };

    if (loading) return (
        <div className="flex flex-col justify-center items-center h-64 text-slate-400 gap-3">
            <Loader2 className="animate-spin text-blue-600" size={32} />
            <p className="text-sm font-medium">جاري تحميل البيانات...</p>
        </div>
    );

    if (error) return (
        <div className="flex flex-col items-center justify-center h-64 text-red-500 bg-red-50/50 rounded-2xl border border-red-100">
            <AlertCircle size={32} className="mb-2" />
            <p>{error}</p>
        </div>
    );

    if (groupedData.length === 0) {
        return <div className="text-center py-20 text-gray-400">لا توجد قدرات لمعايير نشطة للعرض حالياً.</div>;
    }

    return (
        <div className="space-y-10" dir="rtl">
            {groupedData.map(({ name: criterionName, code: criterionCode, items }, sectionIndex) => {
                const isCollapsed = collapsedSections[criterionName];
                
                return (
                    <div key={criterionName} className="border border-gray-100 rounded-[2.5rem] bg-white/65 p-4 md:p-6 shadow-sm animate-section" style={{ "--section-idx": sectionIndex }}>
                        
                        {/* Header Container */}
                        <div className={`flex justify-between items-center cursor-pointer group select-none ${!isCollapsed ? 'mb-4' : 'mb-0'}`} onClick={() => handleToggleSection(criterionName)}>
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-8 bg-blue-600 rounded-full"></div>
                                <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors">
                                    {criterionName}
                                    <span className="mr-3 text-sm font-normal text-gray-400">({getCountText(items.length)})</span>
                                </h2>
                            </div>
                            
                            <div className="flex items-center gap-4">
                                <Button mode="fab" variant="link" size="xs" shape="circle" icon={Plus} className="transition-all duration-300 scale-120 transform hover:rotate-90 transform hover:scale-130" onClick={(e) => {e.stopPropagation();onAddLocal(criterionCode);}}/>
                                <ChevronDown size={24} className={`transition-all duration-500 ease-in-out hover:scale-110  hover:text-blue-700 ${isCollapsed ? 'text-gray-400 rotate-0' : 'text-blue-600 -rotate-180'}`} />
                            </div>
                        </div>
                        
                        {/* Collapsible Grid */}
                        {!isCollapsed && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-top-2 duration-300">
                                {items.map((item, index) => (
                                    <div key={item.code} className="animate-card" style={{ "--card-idx": index }}>
                                        <CapabilityCard 
                                            code={item.code}
                                            name={item.name}
                                            weight={item.weight}
                                            maturity_level={item.maturity_level} 
                                            description={item.description}
                                            isActive={item.is_active}
                                            onEdit={() => onEdit(item)} 
                                            onToggleActive={() => onToggleActive(item)}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}