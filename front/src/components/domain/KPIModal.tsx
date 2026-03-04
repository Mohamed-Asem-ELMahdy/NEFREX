import { useTranslation } from "react-i18next";
import { FormModal } from "../shared/FormModal";
import { KPIRequest } from "@/types/KPI";
import { Status } from "@/types/enums";
import { KPIConfig, validateKPIForm } from "@/validations/KPIValidator";
import { BaseEntityModalProps } from "@/types/common";
import { FieldConfig } from "@/validations/FieldConfig";
import TextInput from "../ui/TextInput";
import TextAreaInput from "../ui/TextAreaInput";
import OriginalSelectInput from "../ui/SelectInput";
import { Frequency } from "@/types/frequency";
import Checkbox from "../ui/Checkbox";
import { SelectOption } from "@/types/common";
import { getAllOptions } from "@/services/MeasurementService";
import { useEffect, useState, useMemo } from "react";
import NumberInput from "../ui/NumberInput";
import { FormulaFieldProps } from "@/types/kpiFormula";

type SelectInputProps = Omit<React.ComponentProps<typeof OriginalSelectInput>, "options"> & {
    options: SelectOption[];
};

const SelectInput = OriginalSelectInput as React.FC<SelectInputProps>;
const textInputClass = "px-4 py-2";
const textAreaInputClass = "px-4 py-2";
const selectInputClass = "px-4 py-2";

const defaultState = {
    preferred_trend: "on" as const,
    frequency: Frequency.DAILY as const,
    status: Status.PENDING as const,
};

export type KPIModalProps = BaseEntityModalProps<KPIRequest> & {
    formulaField?: React.ComponentType<FormulaFieldProps>;
};
// TODO: Arabic translation suggestion is shown once a user fills the English corresponding fields and vice versa

export default function KPIModal({ isOpen, onClose, onSave, initialData }: KPIModalProps) {
    const { t: _ } = useTranslation();
    const [measurementUnitOptions, setMeasurementUnitOptions] = useState<SelectOption[]>([]);
    useEffect(() => {
        const fetchMeasurementUnitOptions = async () => {
            try {
                const options = await getAllOptions();
                setMeasurementUnitOptions(options);
            } catch (error) {
                console.error(error);
                // TODO we have to handle the error gracefully and show a message to the user not just closing the modal
                onClose();
            }
        };
        if (isOpen) {
            fetchMeasurementUnitOptions();
        }
    }, [isOpen, onClose]);

    const frequencyOptions = useMemo<SelectOption[]>(
        () => [
            { value: Frequency.DAILY, label: _("frequency_daily") },
            { value: Frequency.WEEKLY, label: _("frequency_weekly") },
            { value: Frequency.MONTHLY, label: _("frequency_monthly") },
            { value: Frequency.YEARLY, label: _("frequency_yearly") },
        ],
        [_]
    );
    return (
        <FormModal
            isOpen={isOpen}
            onClose={onClose}
            onSave={onSave}
            initialData={initialData}
            title={initialData ? _("edit_kpi") : _("add_kpi")}
            defaultState={defaultState}
            validate={(data) => validateKPIForm(data, _)}
            saveLabel={_("save")}
            validateConfig={KPIConfig as Record<keyof KPIRequest, FieldConfig<unknown>>}
            renderForm={(formData, handleChange, errors) => {
                return (
                    <>
                        <div className="space-y-2">
                            <TextInput
                                shape="circle"
                                className={textInputClass}
                                value={formData.code || ""}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    e.target.name = "code";
                                    handleChange(e);
                                }}
                                message={errors.code}
                                onBlur={() => {}}
                                placeholder={_("code") + `(${_("optional")})`}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextInput
                                shape="circle"
                                className={textInputClass}
                                value={formData.name || ""}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    e.target.name = "name";
                                    handleChange(e);
                                }}
                                message={errors.name}
                                onBlur={() => {}}
                                placeholder={`${_("name")} ${_("english")}`}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextInput
                                shape="circle"
                                className={textInputClass}
                                value={formData.name_ar || ""}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    e.target.name = "name_ar";
                                    handleChange(e);
                                }}
                                message={errors.name_ar}
                                onBlur={() => {}}
                                placeholder={`${_("name")} ${_("arabic")}`}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextAreaInput
                                shape="circle"
                                className={textAreaInputClass}
                                value={formData.description || ""}
                                onChange={(
                                    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
                                ) => {
                                    e.target.name = "description";
                                    handleChange(e);
                                }}
                                message={errors.description}
                                onBlur={() => {}}
                                placeholder={`${_("description")} ${_("english")} (${_("optional")})`}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextAreaInput
                                shape="circle"
                                className={textAreaInputClass}
                                value={formData.description_ar || ""}
                                onChange={(
                                    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
                                ) => {
                                    e.target.name = "description_ar";
                                    handleChange(e);
                                }}
                                message={errors.description_ar}
                                onBlur={() => {}}
                                placeholder={`${_("description")} ${_("arabic")} (${_("optional")})`}
                            />
                        </div>

                        <div className="space-y-2">
                            <TextAreaInput
                                shape="circle"
                                className={textAreaInputClass}
                                value={formData.formula || ""}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    e.target.name = "formula";
                                    handleChange(e);
                                }}
                                message={errors.formula}
                                onBlur={() => {}}
                                placeholder={`${_("formula")} ${_("english")}`}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextAreaInput
                                shape="circle"
                                className={textAreaInputClass}
                                value={formData.formula_ar || ""}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    e.target.name = "formula_ar";
                                    handleChange(e);
                                }}
                                message={errors.formula_ar}
                                onBlur={() => {}}
                                placeholder={`${_("formula")} ${_("arabic")}`}
                            />
                        </div>
                        <div className="space-y-2">
                            <NumberInput
                                shape="circle"
                                className={"px-4 py-2"}
                                value={formData.target?.target_value || ""}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    const numValue =
                                        e.target.value === "" ? "" : Number(e.target.value);
                                    const updatedTarget = {
                                        ...(formData.target || {}),
                                        target_value: numValue,
                                    };
                                    handleChange({
                                        target: {
                                            name: "target",
                                            value: updatedTarget,
                                        },
                                    });
                                }}
                                message={errors.target_value}
                                onBlur={() => {}}
                                placeholder={`${_("target")} ${_("value")}`}
                            />
                            <NumberInput
                                shape="circle"
                                className={"px-4 py-2"}
                                value={formData.target?.tolerance_high || ""}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    const numValue =
                                        e.target.value === "" ? "" : Number(e.target.value);
                                    const updatedTarget = {
                                        ...(formData.target || {}),
                                        tolerance_high: numValue,
                                    };
                                    handleChange({
                                        target: {
                                            name: "target",
                                            value: updatedTarget,
                                        },
                                    });
                                }}
                                message={errors.tolerance_high}
                                onBlur={() => {}}
                                placeholder={`${_("tolerance")} ${_("high")}`}
                            />
                            <NumberInput
                                shape="circle"
                                className={"px-4 py-2"}
                                value={formData.target?.tolerance_low || ""}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    const numValue =
                                        e.target.value === "" ? "" : Number(e.target.value);
                                    const updatedTarget = {
                                        ...(formData.target || {}),
                                        tolerance_low: numValue,
                                    };
                                    handleChange({
                                        target: {
                                            name: "target",
                                            value: updatedTarget,
                                        },
                                    });
                                }}
                                message={errors.tolerance_low}
                                onBlur={() => {}}
                                placeholder={`${_("tolerance")} ${_("low")}`}
                            />
                        </div>
                        <div className="space-y-2">
                            <SelectInput
                                shape="circle"
                                className={selectInputClass}
                                value={formData.frequency || Frequency.DAILY}
                                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                    e.target.name = "frequency";
                                    handleChange({
                                        target: {
                                            name: "frequency",
                                            value: e.target.value as Frequency,
                                        },
                                    });
                                }}
                                message={errors.frequency}
                                onBlur={() => {}}
                                options={frequencyOptions}
                            />
                        </div>
                        <div className="space-y-2">
                            <SelectInput
                                shape="circle"
                                className={selectInputClass}
                                value={formData.measurement_unit_id || ""}
                                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                    e.target.name = "measurement_unit_id";
                                    handleChange(e);
                                }}
                                message={errors.measurement_unit_id}
                                onBlur={() => {}}
                                options={measurementUnitOptions}
                            />
                        </div>
                        <div className="space-y-2">
                            <Checkbox
                                value={"on"}
                                selected={formData.preferred_trend || false}
                                onClick={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    e.target.name = "preferred_trend";
                                    e.target.value = e.target.value == "on" ? "off" : "on";
                                    handleChange(e);
                                }}
                                shape="circle"
                                children={
                                    formData.preferred_trend === "on"
                                        ? _("preferred_trend_positive")
                                        : _("preferred_trend_negative")
                                }
                            />
                        </div>
                    </>
                );
            }}
        />
    );
}
