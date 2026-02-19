import { useState, useEffect } from 'react';
import { Measurement } from '@/types/Measurement';
import { X, Save } from 'lucide-react';
import Button from '@/components/ui/Button';
import Text from '@/components/ui/Text';
import SelectInput from '@/components/ui/SelectInput';
import TextInput from '@/components/ui/TextInput';
import { measurementConfig, validateMeasurementForm } from '@/validations/MeasurementValidator';
interface ModalProbs {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: Partial<Measurement>) => Promise<void>;
    initialData: Measurement | null;
}

const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
];

const defaultState = { status: 'active' as const};
export default function MeasurementModal({ isOpen, onClose, onSave, initialData }: ModalProbs) {
    const [formData, setFormData] = useState<Partial<Measurement>>(initialData ? initialData : defaultState as Partial<Measurement>);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSaving, setIsSaving] = useState(false);
    // to handle data change in the form and validate its value
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        const validator = measurementConfig[name as keyof typeof measurementConfig];
        if (validator) {
            const error = validator.validate(value);
            setErrors(prev => ({ ...prev, [name]: error || '' }));
        }
    };
    // to handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const { isValid, errors: newErrors } = validateMeasurementForm(formData);
        if (!isValid) {
            setErrors(newErrors);
            return;
        }
        try{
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
    // to handle select change in the form and validate its value
    const handleSelectChange = (e: any) => {
        setFormData(prev => ({ ...prev, status: e.target.value }));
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
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity cursor-pointer" onClick={onClose} />
            <div className="min-h-[350px] relative bg-white rounded-3xl shadow-2xl w-full max-w-md transform transition-all animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
                <div className="flex items-center justify-between p-8 pb-4">
                    <Text align="right" variant="title1" weight="bold" color="light-opaque-primary">
                        {initialData ? "Edit Measurement" : "Add New Measurement"}
                    </Text>
                    <button
                        onClick={onClose}
                        className="text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full p-1 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <form  className="flex-1 overflow-y-auto px-8 custom-scrollbar">
                    <div className="space-y-2">
                        <TextInput
                            shape="circle"
                            className="px-4 py-2"
                            value={formData.name || ''}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange({
                                ...e,
                                target: {
                                    ...e.target,
                                    name: "name",
                                    value: e.target.value
                                }
                            }) as any}
                            placeholder="Name"
                            onBlur={() => { }}
                            message={errors.name}
                        />

                    </div>
                    <div className="space-y-2">
                        <SelectInput
                            shape="circle"
                            className="px-4 py-2"
                            options={statusOptions as any}
                            value={formData.status || ''}
                            onChange={handleSelectChange}
                            message=""
                            onBlur={() => { }}
                        />
                    </div>
                    <div className="space-y-2">
                        <TextInput
                            shape="circle"
                            className="px-4 py-2"
                            value={formData.type || ''}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange({
                                ...e,
                                target: {
                                    ...e.target,
                                    name: "type",
                                    value: e.target.value
                                }
                            } as any)}
                            placeholder="Type"
                            onBlur={() => { }}
                            message={errors.type}
                        />
                    </div>
                </form>
                <div className="flex justify-center gap-3 py-4 border-t border-slate-100">
                    <Button
                        type="button"
                        variant="primary"
                        icon={X}
                        icon_pos='left'
                        onClick={onClose}
                        size="m"
                        shape="circle"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="primary"
                        icon={Save}
                        icon_pos='left'
                        onClick={handleSubmit}
                        size="m"
                        shape="circle"
                    >
                        {isSaving ? "Saving..." : "Save Measurement"}
                    </Button>
                </div>
            </div>

        </div>
    );
}
