import { Measurement } from "@/types/Measurement";
import TextInput from "@/components/ui/TextInput";
import { measurementConfig, validateMeasurementForm } from "@/validations/MeasurementValidator";
import { useTranslation } from "react-i18next";
import { Status } from "@/types/enums";
import { FormModal } from "../shared/FormModal";
interface ModalProbs {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: Partial<Measurement>) => Promise<void>;
    initialData: Measurement | null;
}

const defaultState = { status: Status.PENDING } as Partial<Measurement>;
// TODO: Arabic translation suggestion is shown once a user fills the English corresponding fields and vice versa
export default function MeasurementModal({ isOpen, onClose, onSave, initialData }: ModalProbs) {
    const { t: _ } = useTranslation();

    return (
        <FormModal
            isOpen={isOpen}
            onClose={onClose}
            onSave={onSave}
            initialData={initialData}
            defaultState={defaultState}
            title={initialData ? _("edit_measurement") : _("add_measurement")}
            renderForm={(formData, handleChange, errors) => {
                return (
                    <>
                        <div className="space-y-4">
                            <TextInput
                                title={_("measurement_unit_en_name")}
                                shape="circle"
                                className="px-4 py-2"
                                value={formData.name || ""}
                                name="name"
                                onChange={handleChange}
                                placeholder={"Student"}
                                onBlur={() => {}}
                                message={errors.name}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextInput
                                title={_("measurement_unit_ar_name")}
                                shape="circle"
                                className="px-4 py-2"
                                value={formData.name_ar || ""}
                                name="name_ar"
                                onChange={handleChange}
                                placeholder={"طالب"}
                                onBlur={() => {}}
                                message={errors.name_ar}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextInput
                                title={_("measurement_unit_en_type")}
                                shape="circle"
                                className="px-4 py-2"
                                value={formData.type || ""}
                                name="type"
                                onChange={handleChange}
                                placeholder={"Number"}
                                onBlur={() => {}}
                                message={errors.type}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextInput
                                title={_("measurement_unit_ar_type")}
                                shape="circle"
                                className="px-4 py-2"
                                value={formData.type_ar || ""}
                                name="type_ar"
                                onChange={handleChange}
                                placeholder={"عدد"}
                                onBlur={() => {}}
                                message={errors.type_ar}
                            />
                        </div>
                    </>
                );
            }}
            validateConfig={measurementConfig}
            validate={validateMeasurementForm}
        />
    );
}
