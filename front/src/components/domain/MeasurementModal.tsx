import { useState, useEffect } from "react";
import { Measurement } from "@/types/Measurement";
import { X, Save } from "lucide-react";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import OriginalSelectInput from "@/components/ui/SelectInput";
import TextInput from "@/components/ui/TextInput";
import { measurementConfig, validateMeasurementForm } from "@/validations/MeasurementValidator";
import { useTranslation } from "react-i18next";
interface ModalProbs {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: Partial<Measurement>) => Promise<void>;
    initialData: Measurement | null;
}

type SelectOption = {
    label: string;
    value: string | number;
};

/**
 * Here i am overriding the parent component as it expects never[]
 * as options i have to use as any which is not allowed or as never[] which is bad practice
 * so i am using the Omit type to remove the options prop from the parent component
 * and then adding the SelectOption type to the options prop
 */
type SelectInputProps = Omit<React.ComponentProps<typeof OriginalSelectInput>, "options"> & {
    options: SelectOption[];
};

const SelectInput = OriginalSelectInput as React.FC<SelectInputProps>;

const defaultState = { status: "active" as const };
export default function MeasurementModal({ isOpen, onClose, onSave, initialData }: ModalProbs) {
    const { t: _ } = useTranslation();
    const [formData, setFormData] = useState<Partial<Measurement>>(
        initialData ? initialData : (defaultState as Partial<Measurement>)
    );
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSaving, setIsSaving] = useState(false);

    const statusOptions: SelectOption[] = [
        { value: "active", label: _("status_active") },
        { value: "inactive", label: _("status_inactive") },
    ];

    // to handle data change in the form and validate its value
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        const validator = measurementConfig[name as keyof typeof measurementConfig];
        if (validator) {
            const error = validator.validate(value, _);
            setErrors((prev) => ({ ...prev, [name]: error || "" }));
        }
    };
    // to handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const { isValid, errors: newErrors } = validateMeasurementForm(formData, _);
        if (!isValid) {
            setErrors(newErrors);
            return;
        }
        try {
            setIsSaving(true);
            await onSave(formData);
            setFormData(defaultState as Partial<Measurement>);
            setErrors({});
            onClose();
        } catch (error) {
            console.error("Failed to save measurement", error);
        } finally {
            setIsSaving(false);
        }
    };

    // to handle form data when the modal is opened
    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                console.log("Syncing form with data:", initialData);
                setFormData(initialData);
            } else {
                setFormData(defaultState as Partial<Measurement>);
            }

            setErrors({});
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity cursor-pointer"
                onClick={onClose}
            />
            <div className="min-h-[355px] relative bg-white rounded-3xl shadow-2xl w-full max-w-md transform transition-all animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
                <div className="flex items-center justify-between p-8 pb-4">
                    <Text align="right" variant="title1" weight="bold">
                        {initialData ? _("edit_measurement") : _("add_measurement")}
                    </Text>
                    <button
                        onClick={onClose}
                        className="text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full p-1 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form className="flex-1 overflow-y-auto px-8 custom-scrollbar">
                    <div className="space-y-2">
                        <TextInput
                            shape="circle"
                            className="px-4 py-2"
                            value={formData.name || ""}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                e.target.name = "name";
                                handleChange(e);
                            }}
                            placeholder={_("measurement_name")}
                            onBlur={() => {}}
                            message={errors.name}
                        />
                    </div>
                    <div className="space-y-2">
                        <SelectInput
                            shape="circle"
                            className="px-4 py-2"
                            options={statusOptions}
                            value={formData.status || ""}
                            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                e.target.name = "status";
                                handleChange(e);
                            }}
                            message=""
                            onBlur={() => {}}
                        />
                    </div>
                    <div className="space-y-2">
                        <TextInput
                            shape="circle"
                            className="px-4 py-2"
                            value={formData.type || ""}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                e.target.name = "type";
                                handleChange(e);
                            }}
                            placeholder={_("measurement_type")}
                            onBlur={() => {}}
                            message={errors.type}
                        />
                    </div>
                </form>
                <div className="flex justify-center gap-3 py-4 border-t border-slate-100">
                    <Button
                        type="button"
                        variant="primary"
                        icon={X}
                        icon_pos="left"
                        onClick={onClose}
                        size="m"
                        shape="circle"
                    >
                        {_("cancel")}
                    </Button>
                    <Button
                        type="submit"
                        variant="primary"
                        icon={Save}
                        icon_pos="left"
                        onClick={handleSubmit}
                        size="m"
                        shape="circle"
                    >
                        {isSaving ? _("saving") : _("save_measurement")}
                    </Button>
                </div>
            </div>
        </div>
    );
}
