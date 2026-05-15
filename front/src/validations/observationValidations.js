//to validate variable name
export const validateVariable = (
    _,
    value,
    isFinal,
    editingItemVariableName,
    variableNameLookUp
) => {
    const trimmed = value.trim().toLowerCase();
    const alphanumeric = /^[\p{Script=Arabic}a-zA-Z0-9\s]+$/u;

    if (!trimmed) {
        return {
            isValid: false,
            state: isFinal ? "error" : "default",
            msg: isFinal ? _("variable_name_required") : "",
        };
    }

    if (!alphanumeric.test(trimmed)) {
        return { isValid: false, state: "error", msg: _("variable_name_alphanumeric_error") };
    }

    const variableKey = trimmed.replace(/\s+/g, "_");
    if (
        variableNameLookUp.has(variableKey) &&
        variableKey !== editingItemVariableName?.trim().toLowerCase()
    ) {
        return { isValid: false, state: "error", msg: _("variable_name_already_exists") };
    }

    return { isValid: true, state: "success", msg: _("variable_name_verified") };
};

//to validate value
export const validateValue = (_, value, isFinal) => {
    if (!value) {
        return {
            isValid: false,
            state: isFinal ? "error" : "default",
            msg: isFinal ? _("value_required") : "",
        };
    }

    return { isValid: true, state: "success", msg: _("value_verified") };
};

//to validate academic term
export const validateAcademicTerm = (_, value, isFinal) => {
    if (!value) {
        return {
            isValid: false,
            state: isFinal ? "error" : "default",
            msg: isFinal ? _("academic_term_required") : "",
        };
    }

    return { isValid: true, state: "success", msg: _("academic_term_verified") };
};

//to validate status
export const validateStatus = (_, value, isFinal) => {
    if (!value) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: isFinal ? _("status_default_msg") : "",
        };
    }

    return { isValid: true, state: "success", msg: _("status_verified") };
};

//to validate english description
export const validateDescription = (_, value, isFinal) => {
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

//to validate arabic description
export const validateDescriptionAr = (_, value, isFinal) => {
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
