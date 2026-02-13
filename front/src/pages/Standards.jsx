import { useState, useEffect, useMemo } from "react";
import Text          from "../components/ui/Text";
import Button        from "../components/ui/Button";
import TextInput     from "../components/ui/TextInput";
import TextAreaInput from "../components/ui/TextAreaInput";
import SelectInput   from "../components/ui/SelectInput";
import Checkbox      from "../components/ui/Checkbox";
import NumberInput   from "../components/ui/NumberInput";
import StandardGrid  from "../components/domain/StandardGrid";
import { Plus }      from 'lucide-react';
import * as validators from "../validations/standardValidations";
import { standardService } from "../services/standardService";

// --- 1. CONFIG & CONSTANTS ---
const maturityMap = [
    { label: "منخفض", value: "LOW" },
    { label: "متوسط", value: "MEDIUM" },
    { label: "مرتفع", value: "HIGH" }
];
const initialForm = {
    code:     "",
    name:     "",
    weight:   "",
    maturity: "",
    desc:     "",
    active: true
};
const initialFeedback = {
    code:     { state: "default", msg: "" },
    name:     { state: "default", msg: "" },
    weight:   { state: "default", msg: "" },
    maturity: { state: "default", msg: "" },
    desc:     { state: "default", msg: "" }
};

export default function Standards() {
    // --- 2. State Management ---
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [standards, setStandards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isSaveSuccess, setIsSaveSuccess] = useState(false);
    const [error, setError] = useState(null);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState(initialForm);
    const [formFeedback, setFormFeedback] = useState(initialFeedback);

    // --- 3. API SERVICE FUNCTIONS ---
    const refreshData = async () => {
        setLoading(true);
        setError(null);
        const res = await standardService.getAll();
        if (res.success) {
            setStandards(res.data || []);
        } else {
            setError("حدث خطأ أثناء تحميل البيانات");
        }
        setLoading(false);
    };

    // --- 4. LOOKUPS & MEMOS ---
    const nameLookup = useMemo(() => {
        return new Set(standards.map(item => item.name.trim().toLowerCase()));
    }, [standards]);

    // --- 5. EFFECTS ---
    useEffect(() => {
        const load = async () => {
            await refreshData();
        };
        
        load();
    }, []);
    
    
    useEffect(() => {
        const handleEsc = (e) => { 
            if (e.key === "Escape") {
                setIsModalOpen(false);
                setEditingItem(null);
                setIsSaveSuccess(false);
                setFormData(initialForm);
                setFormFeedback(initialFeedback); 
            }
        };
        if (isModalOpen) window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [isModalOpen]);

    // --- 6. VALIDATION LOGIC ---
    const runValidation = async (field, validator, ...args) => {
        const result = await validator(...args);
        setFormFeedback(prev => ({ 
            ...prev, 
            [field]: { state: result.state, msg: result.msg } 
        }));
        return result.isValid;
    };
    
    const checkCode = (isFinal) => runValidation("code", validators.validateCode, formData.code, isFinal, standardService.getByCode, editingItem?.code);
    
    const checkName = (isFinal) => runValidation("name", validators.validateName, formData.name, isFinal, nameLookup, editingItem?.name);
    
    const checkWeight = (isFinal) => runValidation("weight", validators.validateWeight, formData.weight, isFinal);
    
    const checkMaturity = (isFinal) => runValidation("maturity", validators.validateMaturity, formData.maturity, isFinal);
    
    const checkDesc = () => runValidation("desc", validators.validateDesc, formData.desc);

    // --- 7. Handlers ---
    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };
    
    const handleSave = async (e) => {
        if (e) e.preventDefault();
        
        const results = await Promise.all([checkCode(true),checkName(true),checkWeight(true),checkMaturity(true),checkDesc()]);
        if (!results.every(Boolean)) return;
        
        const isEdit = Boolean(editingItem);
        setIsSaving(true);
        
        const getPayload = () => {
            const base = {
                name: formData.name.trim(),
                weight: parseFloat(formData.weight) || 0,
                maturity_level: formData.maturity || "LOW",
                description: formData.desc.trim(),
                is_active: formData.active
            };
            
            if (!isEdit) {
                if (formData.code.trim()) base.code = formData.code.trim();
                return base;
            }
            base.code = formData.code.trim();
            
            return Object.fromEntries(
                Object.entries(base).filter(([key, value]) => {
                    const originalValue = 
                        key === 'maturity_level' ? editingItem.maturity :
                        key === 'is_active' ? editingItem.active :
                        key === 'description' ? editingItem.desc :
                        editingItem[key];
                    return value !== originalValue;
                })
            );
        };
        
        if (Object.keys(getPayload()).length === 0) {
            setIsSaving(false);
            setIsModalOpen(false); 
            return;
        }
        
        const response = isEdit
            ? await standardService.update(editingItem.code, getPayload())
            : await standardService.create(getPayload());
        
        if (response.success) {
            await refreshData();
            (isEdit)
                ? setTimeout(() => {handleDismiss();}, 300)
                : setIsSaveSuccess(true); 
        }
        setIsSaving(false);
    };
    
    const handleToggleStatus = async (item) => {
        await standardService.update(item.code, { is_active: !item.is_active });
        refreshData();
    };
    
    // const handleDelete = async (item) => {
    //     await standardService.delete(item.code);
    //     refreshData();
    // };
    
    const handleAddModal = () => {
        setIsSaveSuccess(false);
        setEditingItem(null);
        setFormData(initialForm);
        setFormFeedback(initialFeedback);
        setIsModalOpen(true);
    };
    
    const handleEditModal = (item) => {
        setEditingItem(item);
        setFormData({
            code: item.code,
            name: item.name,
            weight: item.weight.toString(),
            maturity: item.maturity_level,
            desc: item.description,
            active: item.is_active
        });
        setIsModalOpen(true);
    };
    
    const handleDismiss = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        setIsSaveSuccess(false);
        setFormData(initialForm);
        setFormFeedback(initialFeedback);
    };

    return (
        <div>
            <div className={`max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-8 transition-all duration-300 ${isModalOpen ? "blur-sm pointer-events-none" : ""}`}>
                <section className="flex justify-between items-center">
                    <div>
                        <Text align="right" variant="title1" weight="bold" color="light-opaque-primary">المعايير</Text>
                    </div>
                    <Button variant="primary" size="m" shape="circle" icon={Plus} icon_pos="left" className="transition-transform hover:shadow-lg hover:-translate-y-1" onClick={handleAddModal}>
                        إضافة معيار
                    </Button>
                </section>
                <section className="w-full">
                    <StandardGrid data={standards} loading={loading} error={error} onEdit={handleEditModal} onToggleActive={handleToggleStatus}/>
                </section>
            </div>
            
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir="rtl">
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity" onClick={handleDismiss} />
                    <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md transform transition-all animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
                        <div className="p-8 pb-4">
                            <Text align="right" variant="title1" weight="bold" color="light-opaque-primary">
                                {isSaveSuccess ? "تمت الإضافة بنجاح!" : (editingItem ? "تعديل معيار" : "إضافة معيار")}
                            </Text>
                        </div>
                        
                        <form className="flex-1 overflow-y-auto px-8 custom-scrollbar" onSubmit={handleSave}>
                            <div className="space-y-3 pb-4">
                                <TextInput shape="circle" className="px-4 py-2" placeholder="الكود (اختياري)" maxLength={9} value={formData.code} state={formFeedback.code.state} message={formFeedback.code.msg} onChange={(e) => handleChange("code", e.target.value)} onBlur={() => checkCode(false)} />
                                
                                <TextInput shape="circle" className="px-4 py-2" placeholder="الإسم" maxLength={20} value={formData.name} state={formFeedback.name.state} message={formFeedback.name.msg} onChange={(e) => handleChange("name", e.target.value)} onBlur={() => checkName(false)} />
                                
                                <NumberInput shape="circle" className="px-4 py-2" placeholder="الأولوية (تلقائي: 0)" step={0.05} max={1.00} min={0.00} value={formData.weight} state={formFeedback.weight.state} message={formFeedback.weight.msg} onChange={(e) => handleChange("weight", e.target.value)} onBlur={() => checkWeight(false)} />
                                
                                <SelectInput shape="circle" className="px-4 py-2" searchText="بحث..." selectText="مستوى النضج (تلقائي: منخفض)" value={formData.maturity} state={formFeedback.maturity.state} message={formFeedback.maturity.msg} onChange={(e) => handleChange("maturity", e.target.value)} options={maturityMap} onBlur={() => checkMaturity(false)} />
                                
                                <TextAreaInput shape="circle" className="px-4 py-2" placeholder="الوصف (اختياري)" maxLength={50} value={formData.desc} state={formFeedback.desc.state} message={formFeedback.desc.msg} onChange={(e) => handleChange("desc", e.target.value)} onBlur={() => checkDesc(false)} />
                                
                                <Checkbox shape="circle" className="px-4 py-2" value={true} selected={formData.active} onClick={() => handleChange("active", !formData.active)}>نشط</Checkbox>
                            </div>
                        </form>
                        
                        <div className="p-8 pt-4 border-t border-gray-100 flex items-center gap-4">
                            {isSaveSuccess ? (
                                <>
                                    <Button type="button" onClick={() => handleAddModal()} variant="primary" size="m" shape="radius" className="flex-1">
                                        إضافة معيار آخر
                                    </Button>
                                    <Button type="button" onClick={handleDismiss} variant="tertiary2" size="m" shape="radius" className="flex-1">
                                        إغلاق
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button type="button" onClick={handleSave} variant="primary" size="m" shape="radius" className="flex-1" disabled={isSaving}>
                                        {isSaving ? "جاري الحفظ..." : "حفظ"}
                                    </Button>
                                    <Button type="button" onClick={handleDismiss} variant="tertiary2" size="m" shape="radius" className="flex-1">
                                        إلغاء
                                    </Button>
                                </>
                            )}                        
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}