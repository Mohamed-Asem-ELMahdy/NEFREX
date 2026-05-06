import { useTranslation } from "react-i18next";
import BaseModal from "./BaseModal";
import { useEffect, useState } from "react";

import Button from "../ui/Button";
import { FieldConfig } from "@/validations/FieldConfig";
import { CustomChangeEvent } from "@/types/common";

export interface FormModalProps<T> {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: Partial<T>, addAnother: boolean) => Promise<void>;
    initialData: Partial<T> | null;
    defaultState: Partial<T>;
    title: string;
    renderForm: (
        formData: Partial<T>,
        handleChange: (
            e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement> | CustomChangeEvent
        ) => void,
        errors: Record<string, string>
    ) => React.ReactNode;
    validateConfig: Partial<Record<keyof T, FieldConfig<unknown>>>;
    validate: (
        data: Partial<T>,
        _?: (key: string) => string
    ) => { isValid: boolean; errors: Record<string, string> };
    saveLabel?: string;
}

type footerButton = {
    label: string;
    onClick: () => void | Promise<void>;
    variant: "secondary" | "primary" | "tertiary2";
    shape: "radius" | "rectangle";
    size: "l" | "m" | "s" | "xs";
    icon?: React.ReactNode;
    icon_pos?: "left" | "right" | "center";
    key: string;
    type?: "button" | "submit";
    className?: string;
};
/**
 * @description FormModal is a component that renders a modal with a form and a save button
 * @param isOpen - whether the modal is open
 * @param onClose - function to close the modal
 * @param onSave - function to save the form data
 * @param initialData - initial data for the form
 * @param defaultState - default state for the form
 * @param title - title of the modal
 * @param renderForm - function to render the form
 * @param validateConfig - validation configuration for the form
 * @param validate - function to validate the form data
 * @param saveLabel - label for the save button
 * @returns A modal component with a form and a save button
 * @example
 * <FormModal
 * isOpen={true}
 * onClose={() => {}}
 * onSave={() => {}}
 * initialData={null}
 * defaultState={{}}
 * title="Add KPI"
 * renderForm={() => {}}
 * validateConfig={{}}
 * validate={() => {}}
 * saveLabel="Save"
 * />
 */
export function FormModal<T>({
    isOpen,
    onClose,
    onSave,
    initialData,
    defaultState,
    title,
    renderForm,
    validateConfig,
    validate,
}: FormModalProps<T>) {
    const [formData, setFormData] = useState<Partial<T>>(initialData ? initialData : defaultState);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSaving, setIsSaving] = useState(false);
    const { t: _ } = useTranslation();

    useEffect(() => {
        if (isOpen) {
            setFormData(initialData || defaultState);
            setErrors({});
        }
    }, [isOpen, initialData, defaultState]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement> | CustomChangeEvent
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        const validator = validateConfig[name as keyof typeof validateConfig];
        if (validator) {
            const error = validator.validate(value, _);
            setErrors((prev) => ({ ...prev, [name]: error || "" }));
        }
    };

    // to handle form submission
    const handleSubmit = async (addAnother: boolean) => {
        const { isValid, errors: newErrors } = validate(formData, _);
        setErrors({});
        if (!isValid) {
            console.log("Invalid form data", newErrors);
            setErrors(newErrors);
            return;
        }
        try {
            setIsSaving(true);
            await onSave(formData as T, addAnother);
            if (addAnother) {
                setFormData(defaultState);
                setErrors({});
            } else {
                onClose();
            }
        } catch (error: unknown) {
            console.error(error);
            // Extract field-level errors from the backend response
            if (error && typeof error === "object") {
                const backendErrors: Record<string, string> = {};
                const err = error as Record<string, unknown>;

                for (const key of Object.keys(err)) {
                    // Skip standard Error properties (not backend field errors)
                    if (key === "stack" || key === "status") continue;
                    // Error.name is a string like "Error" — backend 'name' errors are arrays
                    if (key === "name" && typeof err[key] === "string" && !Array.isArray(err[key]))
                        continue;
                    // Error.message is a string — backend 'message' field would be an array
                    if (
                        key === "message" &&
                        typeof err[key] === "string" &&
                        !Array.isArray(err[key])
                    )
                        continue;

                    const val = err[key];
                    if (Array.isArray(val)) {
                        // Field errors come as arrays: { name: ["already exists"] }
                        backendErrors[key] = val.join(", ");
                    } else if (typeof val === "string") {
                        backendErrors[key] = val;
                    }
                }

                // If we have field errors, show them inline
                if (Object.keys(backendErrors).length > 0) {
                    setErrors(backendErrors);
                    return;
                }

                // Fallback: show detail/message as a general error
                const detail = err.detail || err.message;
                if (detail && typeof detail === "string") {
                    setErrors({ _general: detail });
                    return;
                }
            }
        } finally {
            setIsSaving(false);
        }
    };

    const footerButtons: footerButton[] = [
        {
            label: isSaving ? _("saving") : _("save"),
            onClick: () => handleSubmit(false),
            variant: "primary",
            shape: "radius",
            size: "m",
            key: "save",
            type: "button",
            className: "flex-1",
        },
        {
            label: isSaving ? _("saving") : _("save_add_another"),
            onClick: () => handleSubmit(true),
            variant: "primary",
            shape: "radius",
            size: "m",
            key: "save_add_another",
            className: "flex-1 whitespace-nowrap",
            type: "button",
        },
        {
            label: _("cancel"),
            onClick: onClose,
            variant: "tertiary2",
            shape: "radius",
            size: "m",
            key: "cancel",
            type: "button",
            className: "flex-1",
        },
    ];

    const footer = (
        <>
            {footerButtons.map((button) => (
                <Button
                    key={button.key}
                    onClick={button.onClick}
                    variant={button.variant}
                    shape={button.shape}
                    size={button.size}
                    icon={button.icon}
                    icon_pos={button.icon_pos}
                    disabled={isSaving}
                    type={button.type}
                    className={button.className}
                >
                    {button.label}
                </Button>
            ))}
        </>
    );
    return (
        <BaseModal isOpen={isOpen} onClose={onClose} title={title} footer={footer}>
            <div className="space-y-4">
                {errors._general && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                        {errors._general}
                    </div>
                )}
                {renderForm(formData, handleChange, errors)}
            </div>
        </BaseModal>
    );
}
