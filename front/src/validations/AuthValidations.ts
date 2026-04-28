import { LoginCredentials, RegisterCredentials } from "@/types/Auth";

export type Validator = (value: unknown, _?: (key: string) => string) => string | null;

export interface FieldConfig {
    label: string;
    validate: Validator;
}

const emailValidator: Validator = (value, _) => {
    if (!value) return _ ? _("email_required") : "Email is required";
    if (!/^[\w\-.]+@([\w-]+.)+[\w-]{2,}$/.test(value as string)) {
        return _ ? _("email_invalid") : "Invalid email format";
    }
    return null;
};

const passwordValidator: Validator = (value, _) => {
    if (!value) return _ ? _("password_required") : "Password is required";
    if ((value as string).length < 8) {
        return _ ? _("password_too_short") : "Password must be at least 8 characters";
    }
    return null;
};

export const authConfig: Record<keyof LoginCredentials, FieldConfig> = {
    email: {
        label: "Email",
        validate: emailValidator,
    },
    password: {
        label: "Password",
        validate: passwordValidator,
    },
};

export const registerConfig: Record<keyof Omit<RegisterCredentials, "status">, FieldConfig> = {
    username: {
        label: "Username",
        validate: (value, _) => {
            if (!value) return _ ? _("username_required") : "Username is required";
            if ((value as string).trim().length < 6) {
                return _ ? _("username_too_short") : "Username must be at least 6 characters";
            }
            return null;
        },
    },
    email: {
        label: "Email",
        validate: emailValidator,
    },
    password: {
        label: "Password",
        validate: passwordValidator,
    },
    password2: {
        label: "Confirm Password",
        validate: (value, _) => {
            if (!value) return _ ? _("confirm_password_required") : "Confirm password is required";
            return null;
        },
    },
};

export const validateAuthForm = (data: Partial<LoginCredentials>, _?: (key: string) => string) => {
    const errors: Record<string, string> = {};
    let isValid: boolean = true;
    (Object.keys(authConfig) as Array<keyof typeof authConfig>).forEach((key) => {
        const rule = authConfig[key];
        const error = rule.validate(data[key], _);
        if (error) {
            errors[key] = error;
            isValid = false;
        }
    });
    return { isValid, errors };
};

export const validateRegisterForm = (
    data: Partial<RegisterCredentials>,
    _?: (key: string) => string
) => {
    const errors: Record<string, string> = {};
    let isValid: boolean = true;

    (Object.keys(registerConfig) as Array<keyof typeof registerConfig>).forEach((key) => {
        const rule = registerConfig[key];
        const error = rule.validate(data[key], _);
        if (error) {
            errors[key] = error;
            isValid = false;
        }
    });

    if (data.password && data.password2 && data.password !== data.password2) {
        errors.password2 = _ ? _("passwords_do_not_match") : "Passwords do not match";
        isValid = false;
    }

    return { isValid, errors };
};
