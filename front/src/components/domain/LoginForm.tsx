import React, { useState } from "react";
import TextInput from "@/components/ui/TextInput";
import PasswordInput from "@/components/ui/PasswordInput";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LoginCredentials, AuthResponseError } from "@/types/Auth";
import { validateAuthForm } from "@/validations/AuthValidations";

interface LoginFormProps {
    onSubmit: (credentials: LoginCredentials) => Promise<void>;
    isLoading: boolean;
    error: AuthResponseError | null;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, isLoading, error }) => {
    const { t: _ } = useTranslation();
    const [formData, setFormData] = useState<LoginCredentials>({
        email: "",
        password: "",
    });

    const [formErrors, setFormErrors] = useState<Record<string, string>>({});
    // TODO: persist remember me state to localStorage and link it with the autorefresh token hook.
    const [rememberMe, setRememberMe] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (formErrors[name]) {
            setFormErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const { isValid, errors } = validateAuthForm(formData, _);

        if (!isValid) {
            setFormErrors(errors);
            return;
        }

        await onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-sm mt-8 flex flex-col gap-5">
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    {_("email_label")}
                </label>
                <TextInput
                    name="email"
                    placeholder="example@nefrex.com"
                    value={formData.email}
                    message={formErrors.email}
                    onChange={handleChange}
                    onBlur={() => {
                        const { isValid, errors } = validateAuthForm(
                            { ...formData, email: formData.email },
                            _
                        );
                        if (!isValid) {
                            setFormErrors(errors);
                        }
                    }}
                    disabled={isLoading}
                    state={formErrors.email ? "error" : "default"}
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
                        const { isValid, errors } = validateAuthForm(
                            { ...formData, password: formData.password },
                            _
                        );
                        if (!isValid) {
                            setFormErrors(errors);
                        }
                    }}
                    disabled={isLoading}
                    state={formErrors.password ? "error" : "default"}
                />
            </div>

            <div className="flex items-center justify-between">
                <Checkbox
                    value="remember"
                    selected={rememberMe ? "remember" : ""}
                    onClick={() => setRememberMe(!rememberMe)}
                >
                    <span className="text-sm font-medium text-gray-500 group-hover:text-gray-700 transition-colors">
                        {_("remember_me")}
                    </span>
                </Checkbox>
            </div>

            <Button
                type="submit"
                variant="primary"
                size="m"
                shape="radius"
                className="w-full"
                icon={null}
                onClick={() => {}}
            >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : _("login_button")}
            </Button>

            {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-sm text-red-600">{error.detail || _("login_failed")}</p>
                </div>
            )}
        </form>
    );
};
