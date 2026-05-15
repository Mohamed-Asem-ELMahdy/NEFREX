// to validate English description
export const validateDescription = (_, value, isFinal) => {
    const trimmed = value.trim();
    if (!trimmed) {
        return {
            isValid: false,
            state: isFinal ? "error" : "default",
            msg: isFinal ? _("desc_required") : "",
        };
    }
    return { isValid: true, state: "success", msg: _("desc_verified") };
};

// to validate Arabic description
export const validateDescriptionAr = (_, value, isFinal) => {
    const trimmed = value.trim();
    if (!trimmed) {
        return {
            isValid: false,
            state: isFinal ? "error" : "default",
            msg: isFinal ? _("desc_ar_required") : "",
        };
    }
    return { isValid: true, state: "success", msg: _("desc_verified") };
};

// to validate related module
export const validateRelatedModule = (_, value, isFinal) => {
    if (!value) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: isFinal ? _("related_module_default_msg") : "",
        };
    }

    return { isValid: true, state: "success", msg: _("related_module_verified") };
};

// to validate deadline
export const validateDeadLine = (_, value, isFinal) => {
    if (!value) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: isFinal ? _("deadline_default_msg") : "",
        };
    }

    const selectedDate = new Date(value);
    const today = new Date();

    if (selectedDate < today) {
        return {
            isValid: false,
            state: "error",
            msg: _("deadline_cannot_be_in_past"),
        };
    }

    return { isValid: true, state: "success", msg: _("deadline_verified") };
};

// to validate priority
export const validatePriority = (_, value, isFinal) => {
    if (!value) {
        return {
            isValid: true,
            state: isFinal ? "success" : "default",
            msg: isFinal ? _("priority_default_msg") : "",
        };
    }

    return { isValid: true, state: "success", msg: _("priority_verified") };
};

// to validate status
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

// to validate assigned to
export const validateAssignedTo = (_, value, isFinal) => {
    if (!value) {
        return {
            isValid: false,
            state: isFinal ? "error" : "default",
            msg: isFinal ? _("assigned_to_required") : "",
        };
    }

    return { isValid: true, state: "success", msg: _("assigned_to_verified") };
};
