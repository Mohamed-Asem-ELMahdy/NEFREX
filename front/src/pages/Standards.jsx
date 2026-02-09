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

// 1. CONSTANTS & CONFIG
const API_BASE_URL = "/api/v1/criteria/criterion";
const standardMaturity = [
    { label: "منخفض", value: "LOW" },
    { label: "متوسط", value: "MEDIUM" },
    { label: "مرتفع", value: "HIGH" }
];
const initialForm = {
    code: "",
    name: "",
    weight: "",
    maturity: "",
    desc: "",
    active: true
};
const initialFeedback = {
    code: { state: "default", msg: "" },
    name: { state: "default", msg: "" },
    weight: { state: "default", msg: "" },
    maturity: { state: "default", msg: "" },
    desc: { state: "default", msg: "" }
};

export default function Standards() {
    // --- 2. State Management ---
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [standards, setStandards] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState(null);
    const [editingItem, setEditingItem] = useState(null);
    
    const standardsLookup = useMemo(() => {
        const codeMap = new Set();
        const nameMap = new Set();
    
        if (standards) {
            standards.forEach(item => {
                codeMap.add(item.code);
                nameMap.add(item.name.trim().toLowerCase());
            });
        }
        
        return { codes: codeMap, names: nameMap };
    }, [standards]);

    // Consolidated Form States
    const [formData, setFormData] = useState(initialForm);
    const [formFeedback, setFormFeedback] = useState(initialFeedback);

    // --- 3. Effects & Data Fetching ---
    const myFetch = async (process, standard_data = null, identifier = null) => {       
        try {
            if (process === 'get') setLoading(true);
            else setIsSaving(true); 
            
            let res;

            switch (process) {
                case 'get': {
                    res = await fetch(`${API_BASE_URL}/`);
                    if (!res.ok) throw new Error("Failed to fetch");
                    let resultData = await res.json();
                    // console.log("Full Data from Server:", resultData);
                    setStandards(resultData);
                    return { success: true };
                }
                
                case 'find': {
                    res = await fetch(`${API_BASE_URL}/${identifier}/`);
                    if (!res.ok) {
                        if (res.status === 404) {
                            console.warn("Criterion not found");
                            return { success: false, status: 404, msg: "المعيار غير موجود" };
                        }
                        throw new Error("Fetch failed");
                    }
                    return { success: true};
                }
                case 'add':
                case 'edit': {
                    const isEdit = process === 'edit';
                    const url = isEdit ? `${API_BASE_URL}/${identifier}/` : `${API_BASE_URL}/`;
                    const method = isEdit ? 'PATCH' : 'POST';
                    
                    res = await fetch(url, {
                        method: method,
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(standard_data),
                    });
                    
                    const data = await res.json();
                    
                    if (!res.ok) {
                        if (data.name) updateFeedback("name", "error", "هذا الاسم مستخدم مسبقا");
                        if (data.code) updateFeedback("code", "error", "هذا الكود مستخدم مسبقا");
                        
                        return { success: false, status: res.status, data };
                    }
                    
                    if (isEdit) {setStandards(prev => prev.map(item => item.code === identifier ? data : item));}
                    else {setStandards(prev => [...(prev || []), data]);}
                    
                    return { success: true };
                }
                case 'delete': {
                    setStandards(prev => prev.filter(item => item.code !== identifier));
                    
                    res = await fetch(`${API_BASE_URL}/${identifier}/`, { method: 'DELETE' });
                    
                    if (!res.ok) {await myFetch('get'); return { success: false };}
                    
                    return { success: true };
                }
                default:
                    return { success: false };
            }
        } catch (err) {
            console.error(err);
            setError("حدث خطأ في الاتصال بالخادم");
            return { success: false };
        } finally {
            setLoading(false);
            setIsSaving(false);
        }
    };

    useEffect(() => {myFetch('get', null, null); }, []);

    useEffect(() => {
        const handleEsc = (e) => { if (e.key === "Escape") handleDismiss(); };
        if (isModalOpen) window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [isModalOpen]);

    // --- 4. Validation Logic ---
    const updateFeedback = (field, state, msg) => {
        setFormFeedback(prev => ({ ...prev, [field]: { state, msg } }));
    };

    const checkCode = (isFinal) => {
        const value = formData.code.trim();
        let isValid = true;
        let state = "default", msg ="";
        
        if(value)
        {   
            const isDuplicate = standardsLookup.codes.has(value) && value !== editingItem?.code;

            if (isDuplicate) {
                state = "error";
                msg = "هذا الكود مستخدم مسبقاً";
                isValid = false;
            } else if (value.length !== 9) {
                state = isFinal ? "error" : "default";
                msg = isFinal ? "يجب أن يتكون الكود من 9 خانات (مثال: CRIT-0001)" : "";
                isValid = false;
            } else if (!/^CRIT-(?!0000)\d{4}$/.test(value)) {
                state = "error";
                msg = "يجب أن يكون الكود بالصيغة CRIT-0001";
                isValid = false;
            }
            else {
                state = "success";
                msg = "تم التحقق من الكود";
                isValid = true;
            } 
        }
        else if(isFinal)
        {
            state = "success";
            msg = "سيتم انشاء الكود تلقائياً";
        }
        updateFeedback("code", state, msg);
        return isValid;
    };

    const checkName = (isFinal) => {
        const value = formData.name.trim().toLowerCase();
        let isValid = true;
        let state = "success", msg = "تم التحقق من الاسم";
        const alphanumeric = /^[\u0600-\u06FFa-zA-Z0-9\u0660-\u0669\s]+$/;

        if (!value) {
            state = isFinal ? "error" : "default";
            msg = isFinal ? "عذراً، يجب إدخال اسم المعيار" : "";
            isValid = false;
        } else if (!alphanumeric.test(value)) {
            state = "warning";
            msg = "يجب أن يحتوي الاسم على حروف أو أرقام فقط";
        }
        else {
            const isDuplicate = standardsLookup.names.has(value) && value !== editingItem?.name.trim().toLowerCase();

            if (isDuplicate) {
                state = "error";
                msg = "هذا الاسم مستخدم مسبقا في معيار آخر";
                isValid = false;
            }
        }
        updateFeedback("name", state, msg);
        return isValid;
    };

    const checkWeight = (isFinal) => {
        const value = formData.weight; 
        let isValid = true;
        let state = "default";
        let msg = "";

        if (value) { 
            state = "success";
            msg = "تم التحقق من الأولوية";
        } 
        else if(isFinal)
        {  
            state = "success";
            msg = "سيتم حفظ الأولوية كـ '0' تلقائياً";
        }    
        
        updateFeedback("weight", state, msg);
        return isValid;
    };

    const checkMaturity = (isFinal) => {
        const value = formData.maturity;
        let isValid = true;
        let state = value? "success" : "default";
        let msg = value? "تم التحقق من مستوى النضج" : "";

        if(isFinal && !value)
        {
            state = "success";
            msg = "سيتم حفظ المستوى كـ 'منخفض' تلقائياً";
        }    

        updateFeedback("maturity", state, msg);
        return isValid;
    };

    const checkDesc = () => {
        let isValid = true;
        let state = "success", msg = "";

        updateFeedback("desc", state, msg);
        return isValid;
    };

    // --- 5. Handlers ---
    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const openAddModal = () => {
        setEditingItem(null);
        resetForm();
        setIsModalOpen(true);
    };

    const openEditModal = (item) => {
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

    const handleSave = async (e) => {
        if (e) e.preventDefault();
        
        const results = [checkCode(true), checkName(true), checkWeight(true), checkMaturity(true), checkDesc()];
        
        const isEdit = Boolean(editingItem);
        const trimmedCode = formData.code.trim();
        const trimmedName = formData.name.trim();
        const trimmedDesc = formData.desc.trim();
        const payload = {};

        if (results.every(isValid => isValid)) {
            if(isEdit)
            {
                if (trimmedCode !== editingItem.code) payload.code = trimmedCode;
                if (trimmedName !== editingItem.name) payload.name = trimmedName;
                if (parseFloat(formData.weight) !== parseFloat(editingItem.weight)) payload.weight = parseFloat(formData.weight) || 0.0;
                if (formData.maturity !== editingItem.maturity_level) payload.maturity_level = formData.maturity || "LOW";
                if (trimmedDesc !== editingItem.description) payload.description = trimmedDesc;
                if (formData.active !== editingItem.is_active) payload.is_active = formData.active;
                
                
                if (Object.keys(payload).length === 0) {
                    setIsModalOpen(false); 
                    return;
                };
            }
            else 
            {
                    if(trimmedCode) payload.code = trimmedCode ;
                    payload.name = trimmedName;
                    payload.weight = parseFloat(formData.weight) || 0.0;
                    payload.maturity_level = formData.maturity || "LOW";
                    payload.description = trimmedDesc;
                    payload.is_active = formData.active;
            }

            const response = isEdit? await myFetch('edit', payload, editingItem.code) : await myFetch('add', payload);
            if (response.success) {
                setTimeout(() => {
                    setIsModalOpen(false);
                    setTimeout(() => {
                        resetForm();
                        setEditingItem(null);
                    }, 300);
                }, 300);
            }
        }
    }

    const resetForm = () => {
        setFormData(initialForm);
        setFormFeedback(initialFeedback);
    }

    const handleDismiss = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        resetForm();
    };

    const handleToggle = async (item) => {
        // Optional: Add a local 'toggling' state if you want to show a spinner on the card
        await myFetch('edit', { is_active: !item.is_active }, item.code);
    };

    return (
        <div>
            <div className={`max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-8 transition-all duration-300 ${isModalOpen ? "blur-sm pointer-events-none" : ""}`}>
                <section className="flex justify-between items-center">
                    <div>
                        <Text align="right" variant="title1" weight="bold" color="light-opaque-primary">المعايير</Text>
                    </div>
                    <Button variant="primary" size="m" shape="circle" icon={Plus} icon_pos="left" className="transition-transform hover:shadow-lg hover:-translate-y-1" onClick={openAddModal}>
                        إضافة معيار
                    </Button>
                </section>
                <section className="w-full">
                    <StandardGrid data={standards} loading={loading} error={error} onEdit={openEditModal} onToggleActive={handleToggle}/>
                </section>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir="rtl">
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity cursor-pointer" onClick={handleDismiss} />
                    <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md transform transition-all animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
                        <div className="p-8 pb-4">
                            <Text align="right" variant="title1" weight="bold" color="light-opaque-primary">
                                {editingItem ? "تعديل معيار" : "إضافة معيار"}
                            </Text>
                        </div>

                        <form className="flex-1 overflow-y-auto px-8 custom-scrollbar" onSubmit={handleSave}>
                            <div className="space-y-3 pb-4">
                                <TextInput shape="circle" className="px-4 py-2" placeholder="الكود (اختياري)" maxLength={9} value={formData.code} state={formFeedback.code.state} message={formFeedback.code.msg} onChange={(e) => handleChange("code", e.target.value)} onBlur={() => checkCode(false)} />
                                <TextInput shape="circle" className="px-4 py-2" placeholder="الإسم" maxLength={20} value={formData.name} state={formFeedback.name.state} message={formFeedback.name.msg} onChange={(e) => handleChange("name", e.target.value)} onBlur={() => checkName(false)} />
                                
                                <NumberInput shape="circle" className="px-4 py-2" placeholder="الأولوية (تلقائي: 0)" step={0.05} max={1.00} min={0.00} value={formData.weight} state={formFeedback.weight.state} message={formFeedback.weight.msg} onChange={(e) => handleChange("weight", e.target.value)} onBlur={() => checkWeight(false)} />
                                
                                <SelectInput shape="circle" className="px-4 py-2" searchText="بحث..." selectText="مستوى النضج (تلقائي: منخفض)" value={formData.maturity} state={formFeedback.maturity.state} message={formFeedback.maturity.msg} onChange={(e) => handleChange("maturity", e.target.value)} options={standardMaturity} onBlur={() => checkMaturity(false)} />
                                
                                <TextAreaInput shape="circle" className="px-4 py-2" placeholder="الوصف (اختياري)" maxLength={50} value={formData.desc} state={formFeedback.desc.state} message={formFeedback.desc.msg} onChange={(e) => handleChange("desc", e.target.value)} onBlur={() => checkDesc(false)} />
                                
                                <Checkbox shape="circle" className="px-4 py-2" value={true} selected={formData.active} onClick={() => handleChange("active", !formData.active)}>نشط</Checkbox>
                            </div>
                        </form>

                        <div className="p-8 pt-4 border-t border-gray-100 flex items-center gap-4">
                            <Button type="button" onClick={handleSave} variant="primary" size="m" shape="radius" className="flex-1" disabled={isSaving}>{isSaving ? "جاري الحفظ..." : "حفظ"}</Button>
                            <Button type="button" onClick={handleDismiss} variant="tertiary2" size="m" shape="radius" className="flex-1">إلغاء</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}