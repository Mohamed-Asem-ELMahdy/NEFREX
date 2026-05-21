import { AlertCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ErrorViewProps {
    message?: string;
    onRetry?: () => void;
    retryText?: string;
    className?: string;
}

export default function ErrorView({
    message,
    onRetry,
    retryText,
    className = "h-64",
}: ErrorViewProps) {
    const { t: _ } = useTranslation();

    return (
        <div
            className={`flex flex-col items-center justify-center text-red-500 bg-red-50/50 rounded-2xl border border-red-100 p-6 ${className}`}
        >
            <AlertCircle size={32} className="mb-2" />
            <p className="text-center">{message || _("error_loading")}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="mt-4 text-sm underline hover:text-red-700 transition-colors"
                >
                    {retryText || _("retry")}
                </button>
            )}
        </div>
    );
}
