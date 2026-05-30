import { useTranslation } from "react-i18next";
import { EvidenceFormData } from "@/types/Evidence";
import { FileType } from "@/types/Attachment";
import { EvidenceConfig, validateEvidenceForm } from "@/validations/EvidenceValidator";
import { BaseEntityModalProps } from "@/types/common";
import { FieldConfig } from "@/validations/FieldConfig";
import OriginalSelectInput from "../ui/SelectInput";
import { SelectOption } from "@/types/common";
import { useState, useEffect } from "react";
import { getObservationOptions } from "@/services/EvidenceService";
import AttachmentModal from "../shared/AttachmentModal";

type SelectInputProps = Omit<React.ComponentProps<typeof OriginalSelectInput>, "options"> & {
    title?: string;
    options: SelectOption[];
    shape?: string;
    state?: string;
    message?: string;
    selectText?: string;
    onBlur?: () => void;
};

const SelectInput = OriginalSelectInput as React.FC<SelectInputProps>;
const selectInputClass = "px-4 py-2";

const defaultState: Partial<EvidenceFormData> = {
    file_type: FileType.OTHER,
};

export type EvidenceModalProps = BaseEntityModalProps<EvidenceFormData> & {
    isEditing?: boolean;
};

export default function EvidenceModal({
    isOpen,
    onClose,
    onSave,
    initialData,
    isEditing = false,
}: EvidenceModalProps) {
    const { t: _ } = useTranslation();
    const [observationOptions, setObservationOptions] = useState<SelectOption[]>([]);

    useEffect(() => {
        if (isOpen) {
            getObservationOptions()
                .then((options) =>
                    setObservationOptions([{ value: "", label: _("none") || "None" }, ...options])
                )
                .catch((err) => console.error("Failed to fetch observations", err));
        }
    }, [isOpen, _]);

    return (
        <AttachmentModal<EvidenceFormData>
            isOpen={isOpen}
            onClose={onClose}
            onSave={onSave}
            initialData={initialData}
            isEditing={isEditing}
            title={isEditing ? _!("edit_evidence") : _!("upload_evidence")}
            validateConfig={EvidenceConfig as Record<keyof EvidenceFormData, FieldConfig<unknown>>}
            validate={(data) => validateEvidenceForm(data, _, isEditing)}
            defaultState={defaultState}
            renderCustomFields={(formData, handleChange, errors) => (
                <div className="space-y-2">
                    <SelectInput
                        title={_("select_observation")}
                        shape="circle"
                        className={selectInputClass}
                        value={formData.observation_id || ""}
                        name="observation_id"
                        onChange={handleChange}
                        state={errors.observation_id ? "error" : "default"}
                        message={errors.observation_id}
                        onBlur={() => {}}
                        options={observationOptions}
                        selectText={
                            _("select_observation") ||
                            `Observation (${_("optional") || "optional"})`
                        }
                    />
                </div>
            )}
        />
    );
}
