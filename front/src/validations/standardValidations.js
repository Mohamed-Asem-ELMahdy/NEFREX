import { standardService } from "../services/standardService";

//to validate code
export const validateCode = async (_, value, isFinal, editingItemCode) => {
    const trimmed = value.trim();
    if (!trimmed) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: isFinal ? _("will_generate_code_automatically") : "",
        };
    }

    if (!/^CRIT-(?!0000)\d{4}$/.test(trimmed)) {
        return { isValid: false, state: "error", msg: _("crit_code_format_error") };
    }

    if (editingItemCode && trimmed === editingItemCode) {
        return { isValid: true, state: "success", msg: "" };
    }

    const existing = await standardService.getByCode(trimmed);
    if (existing.success) {
        return { isValid: false, state: "error", msg: _("code_already_exists") };
    }

    return { isValid: true, state: "success", msg: _("code_verified") };
};

//to validate name
export const validateName = (_, value, isFinal, editingItemName, nameLookup) => {
    const trimmed = value.trim().toLowerCase();
    const alphanumeric = /^[\u0600-\u06FFa-zA-Z0-9\u0660-\u0669\s]+$/;

    if (!trimmed) {
        return {
            isValid: false,
            state: isFinal ? "error" : "default",
            msg: isFinal ? _("crit_name_required") : "",
        };
    }

    if (!alphanumeric.test(trimmed)) {
        return {
            isValid: false,
            state: "warning",
            msg: _("name_alphanumeric_error"),
        };
    }

    if (nameLookup.has(trimmed) && trimmed !== editingItemName?.trim().toLowerCase()) {
        return { isValid: false, state: "error", msg: _("crit_name_exists") };
    }

    return { isValid: true, state: "success", msg: _("name_verified") };
};

//to validate weight
export const validateWeight = (_, value, isFinal) => {
    if (!value) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: isFinal ? _("weight_default_msg") : "",
        };
    }

    return { isValid: true, state: "success", msg: _("weight_verified") };
};

//to validate maturity_level
export const validateMaturity = (_, value, isFinal) => {
    if (!value) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: isFinal ? _("maturity_default_msg") : "",
        };
    }

    return { isValid: true, state: "success", msg: _("maturity_verified") };
};

//to validate description-
export const validateDesc = (_, value, isFinal) => {
    const trimmed = value.trim();
    if (!trimmed) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: "",
        };
    }
    return { isValid: true, state: "success", msg: _("desc_verified") };
};
