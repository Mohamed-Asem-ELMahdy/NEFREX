import { useRegisterCommand } from "@/commands/authCommands";
import { RegisterForm } from "@/components/domain/RegisterForm";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { useRegister } from "@/hooks/useAuth";

export default function Register() {
    const registerMutation = useRegister();
    const { execute: handleRegister } = useRegisterCommand(registerMutation);
    return (
        <AuthLayout
            title="create_account"
            subtitle="please_fill_in_your_details"
            linkText="login"
            linkHref="/login"
            linkLabel="already_have_an_account"
        >
            <RegisterForm
                onSubmit={handleRegister}
                isLoading={registerMutation.isPending}
                error={registerMutation.error}
            />
        </AuthLayout>
    );
}
