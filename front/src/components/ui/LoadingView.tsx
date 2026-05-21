import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";

interface LoadingViewProps {
    message?: string;
    className?: string;
}

export default function LoadingView({ message, className = "h-64" }: LoadingViewProps) {
    const { t: _ } = useTranslation();

    return (
        <div
            className={`flex flex-col justify-center items-center text-slate-400 gap-3 ${className}`}
        >
            <Loader2 className="animate-spin text-primary-500" size={32} />
            <p className="text-sm font-medium">{message || _("loading_data")}</p>
        </div>
    );
}
