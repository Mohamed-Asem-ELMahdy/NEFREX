import { useLoginCommand } from "@/commands/authCommands";
import { useLogin } from "@/hooks/useAuth";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LoginForm } from "@/components/domain/LoginForm";

export default function Login() {
    const loginMutation = useLogin();
    const { execute: handleLogin } = useLoginCommand(loginMutation);

    return (
        <AuthLayout
            title="welcome"
            subtitle="please_sign_in_to_your_account"
            linkText="register"
            linkHref="/register"
            linkLabel="dont_have_an_account"
        >
            <LoginForm
                onSubmit={handleLogin}
                isLoading={loginMutation.isPending}
                error={loginMutation.error}
            />
        </AuthLayout>
    );
}
