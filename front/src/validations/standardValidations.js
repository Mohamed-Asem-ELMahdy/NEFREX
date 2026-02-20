import { standardService } from "../services/standardService";

//to validate code
export const validateCode = async (value, isFinal, editingItemCode) => {
    const trimmed = value.trim();
    if (!trimmed) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: isFinal ? "سيتم انشاء الكود تلقائياً" : "",
        };
    }

    if (!/^CRIT-(?!0000)\d{4}$/.test(trimmed)) {
        return { isValid: false, state: "error", msg: "يجب أن يكون الكود بالصيغة CRIT-0001" };
    }

    if (editingItemCode && trimmed === editingItemCode) {
        return { isValid: true, state: "success", msg: "" };
    }

    const existing = await standardService.getByCode(trimmed);
    if (existing.success) {
        return { isValid: false, state: "error", msg: "هذا الكود مستخدم مسبقاً" };
    }

    return { isValid: true, state: "success", msg: "تم التحقق من الكود" };
};

//to validate name
export const validateName = (value, isFinal, editingItemName, nameLookup) => {
    const trimmed = value.trim().toLowerCase();
    const alphanumeric = /^[\u0600-\u06FFa-zA-Z0-9\u0660-\u0669\s]+$/;

    if (!trimmed) {
        return {
            isValid: false,
            state: isFinal ? "error" : "default",
            msg: isFinal ? "عذراً، يجب إدخال اسم المعيار" : "",
        };
    }

    if (!alphanumeric.test(trimmed)) {
        return {
            isValid: false,
            state: "warning",
            msg: "يجب أن يحتوي الاسم على حروف أو أرقام فقط",
        };
    }

    if (nameLookup.has(trimmed) && trimmed !== editingItemName?.trim().toLowerCase()) {
        return { isValid: false, state: "error", msg: "هذا الاسم مستخدم مسبقا في معيار آخر" };
    }

    return { isValid: true, state: "success", msg: "تم التحقق من الاسم" };
};

//to validate weight
export const validateWeight = (value, isFinal) => {
    if (!value) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: isFinal ? "سيتم حفظ الأهمية كـ '0' تلقائياً" : "",
        };
    }

    return { isValid: true, state: "success", msg: "تم التحقق من الأهمية" };
};

//to validate maturity_level
export const validateMaturity = (value, isFinal) => {
    if (!value) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: isFinal ? "سيتم حفظ المستوى كـ 'منخفض' تلقائياً" : "",
        };
    }

    return { isValid: true, state: "success", msg: "تم التحقق من مستوى التنفيذ" };
};

//to validate description-
export const validateDesc = () => {
    return { isValid: true, state: "success", msg: "" };
};
