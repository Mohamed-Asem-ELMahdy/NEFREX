import { X } from "lucide-react";
import Text from "@/components/ui/Text";
export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    footer: React.ReactNode;
}

export default function BaseModal({ isOpen, onClose, title, children, footer }: ModalProps) {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity cursor-pointer"
                onClick={onClose}
            />

            <div className="min-h-[355px] relative bg-white rounded-3xl shadow-2xl w-full max-w-md transform transition-all animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
                <div className="flex items-center justify-between p-8 pb-4">
                    <Text align="right" variant="title1" weight="bold">
                        {title}
                    </Text>
                    <button
                        onClick={onClose}
                        className="text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full p-1 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                {/* Body */}
                <form className="flex-1 overflow-y-auto px-8 custom-scrollbar">{children}</form>

                {/* Footer */}
                {footer && (
                    <div className="flex justify-center gap-3 py-4 border-t border-slate-100">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
}
