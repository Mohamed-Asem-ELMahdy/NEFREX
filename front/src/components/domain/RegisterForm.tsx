import React, { useState, useMemo } from "react";
import { Loader2 } from "lucide-react";
import TextInput from "@/components/ui/TextInput";
import PasswordInput from "@/components/ui/PasswordInput";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import { useTranslation } from "react-i18next";
import { RegisterCredentials, RegisterResponseError } from "@/types/Auth";
import { validateRegisterForm } from "@/validations/AuthValidations";

interface RegisterFormProps {
    onSubmit: (credentials: RegisterCredentials) => Promise<void>;
    isLoading: boolean;
    error: RegisterResponseError | null;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSubmit, isLoading, error }) => {
    const { t: _ } = useTranslation();
    const [formData, setFormData] = useState<RegisterCredentials>({
        username: "",
        email: "",
        password: "",
        password2: "",
    });

    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
    const [agreeToTerms, setAgreeToTerms] = useState(false);

    // Compute server errors from error prop without calling setState
    const serverErrors = useMemo(() => {
        if (!error) return {};

        const errors: Record<string, string> = {};
        // Extract field-specific errors from server response
        // Server returns format: { "email": ["error message"], "username": ["error message"] }
        Object.keys(error).forEach((field) => {
            if (
                field !== "non_field_errors" &&
                field !== "name" &&
                field !== "message" &&
                field !== "status"
            ) {
                const fieldError = error[field as keyof RegisterResponseError];
                if (Array.isArray(fieldError)) {
                    // Take first error if multiple
                    errors[field] = fieldError[0] || "";
                } else if (typeof fieldError === "string") {
                    errors[field] = fieldError;
                }
            }
        });
        return errors;
    }, [error]);

    // Combine validation and server errors
    const formErrors = { ...serverErrors, ...validationErrors };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (validationErrors[name]) {
            setValidationErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();

        const { isValid, errors } = validateRegisterForm(formData, _);

        if (!isValid) {
            setValidationErrors(errors);
            return;
        }

        // Clear previous validation errors before submission
        setValidationErrors({});
        await onSubmit(formData);
        // Server errors will be computed via useMemo
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-sm mt-8 flex flex-col gap-5">
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    {_("username_label")}
                </label>
                <TextInput
                    name="username"
                    placeholder={_("username_placeholder")}
                    value={formData.username}
                    onChange={handleChange}
                    onBlur={() => {
                        const { isValid, errors } = validateRegisterForm(
                            { ...formData, username: formData.username },
                            _
                        );
                        if (!isValid) {
                            setValidationErrors(errors);
                        }
                    }}
                    state={formErrors.username ? "error" : "default"}
                    message={formErrors.username}
                    disabled={isLoading}
                />
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    {_("email_label")}
                </label>
                <TextInput
                    name="email"
                    placeholder="example@nefrex.com"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => {
                        const { isValid, errors } = validateRegisterForm(
                            { ...formData, email: formData.email },
                            _
                        );
                        if (!isValid) {
                            setValidationErrors(errors);
                        }
                    }}
                    state={formErrors.email ? "error" : "default"}
                    message={formErrors.email}
                    disabled={isLoading}
                />
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    {_("password_label")}
                </label>
                <PasswordInput
                    placeholder="********"
                    value={formData.password}
                    message={formErrors.password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleChange({
                            ...e,
                            target: { ...e.target, name: "password", value: e.target.value },
                        } as React.ChangeEvent<HTMLInputElement>)
                    }
                    onBlur={() => {
                        const { isValid, errors } = validateRegisterForm(
                            { ...formData, password: formData.password },
                            _
                        );
                        if (!isValid) {
                            setValidationErrors(errors);
                        }
                    }}
                    disabled={isLoading}
                    state={formErrors.password ? "error" : "default"}
                />
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    {_("confirm_password_label")}
                </label>
                <PasswordInput
                    placeholder="********"
                    value={formData.password2}
                    message={formErrors.password2}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleChange({
                            ...e,
                            target: { ...e.target, name: "password2", value: e.target.value },
                        } as React.ChangeEvent<HTMLInputElement>)
                    }
                    onBlur={() => {
                        const { isValid, errors } = validateRegisterForm(
                            { ...formData, password2: formData.password2 },
                            _
                        );
                        if (!isValid) {
                            setValidationErrors(errors);
                        }
                    }}
                    disabled={isLoading}
                    state={formErrors.password2 ? "error" : "default"}
                />
            </div>

            {/* TODO: add validation error display for terms checkbox */}
            <Checkbox
                value="terms"
                selected={agreeToTerms ? "terms" : ""}
                onClick={() => setAgreeToTerms(!agreeToTerms)}
            >
                <span className="text-sm font-medium text-gray-500 group-hover:text-gray-700 transition-colors">
                    {_("agree_to_terms")}
                </span>
            </Checkbox>

            <Button
                type="submit"
                variant="primary"
                size="m"
                shape="radius"
                className="w-full"
                icon={null}
                onClick={() => {}}
            >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : _("register_button")}
            </Button>

            {error && error.non_field_errors && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-sm text-red-600">
                        {Array.isArray(error.non_field_errors)
                            ? error.non_field_errors[0]
                            : error.non_field_errors}
                    </p>
                </div>
            )}

            {/* Display a generic error message if the server returns a `message` field */}
            {error &&
                error.message &&
                !error.non_field_errors &&
                Object.keys(formErrors).length === 0 && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                        <p className="text-sm text-red-600">{error.message}</p>
                    </div>
                )}
        </form>
    );
};
