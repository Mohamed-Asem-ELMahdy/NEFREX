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
                                title={_("kpi_code")}
                                shape="circle"
                                className={textInputClass}
                                value={formData.code || ""}
                                name="code"
                                onChange={handleChange}
                                message={errors.code}
                                onBlur={() => {}}
                                placeholder={"CRIT01k01"}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextInput
                                title={_("kpi_en_name")}
                                shape="circle"
                                className={textInputClass}
                                value={formData.name || ""}
                                name="name"
                                onChange={handleChange}
                                message={errors.name}
                                onBlur={() => {}}
                                placeholder={"Student Attendance Rate"}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextInput
                                title={_("kpi_ar_name")}
                                shape="circle"
                                className={textInputClass}
                                value={formData.name_ar || ""}
                                name="name_ar"
                                onChange={handleChange}
                                message={errors.name_ar}
                                onBlur={() => {}}
                                placeholder={"معدل حضور الطلاب"}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextAreaInput
                                title={_("kpi_en_description")}
                                shape="circle"
                                className={textAreaInputClass}
                                value={formData.description || ""}
                                name="description"
                                onChange={handleChange}
                                message={errors.description}
                                onBlur={() => {}}
                                placeholder={""}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextAreaInput
                                title={_("kpi_ar_description")}
                                shape="circle"
                                className={textAreaInputClass}
                                value={formData.description_ar || ""}
                                name="description_ar"
                                onChange={handleChange}
                                message={errors.description_ar}
                                onBlur={() => {}}
                                placeholder={""}
                            />
                        </div>

                        <div className="space-y-2">
                            <TextAreaInput
                                title={_("kpi_en_formula")}
                                shape="circle"
                                className={textAreaInputClass}
                                value={formData.formula || ""}
                                name="formula"
                                onChange={handleChange}
                                message={errors.formula}
                                onBlur={() => {}}
                                placeholder={""}
                            />
                        </div>
                        <div className="space-y-2">
                            <TextAreaInput
                                title={_("kpi_ar_formula")}
                                shape="circle"
                                className={textAreaInputClass}
                                value={formData.formula_ar || ""}
                                name="formula_ar"
                                onChange={handleChange}
                                message={errors.formula_ar}
                                onBlur={() => {}}
                                placeholder={""}
                            />
                        </div>
                        <div className="space-y-2">
                            <NumberInput
                                title={_("kpi_target")}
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
                                placeholder={_("kpi_target_placeholder")}
                            />
                            <NumberInput
                                title={_("kpi_tolerance_high")}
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
                                placeholder={_("kpi_tolerance_high_placeholder")}
                            />
                            <NumberInput
                                title={_("kpi_tolerance_low")}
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
                                placeholder={_("kpi_tolerance_low_placeholder")}
                            />
                        </div>
                        <div className="space-y-2">
                            <SelectInput
                                title={_("kpi_interval")}
                                shape="circle"
                                className={selectInputClass}
                                value={formData.frequency || Frequency.DAILY}
                                name="frequency"
                                onChange={handleChange}
                                message={errors.frequency}
                                onBlur={() => {}}
                                options={frequencyOptions}
                            />
                        </div>
                        <div className="space-y-2">
                            <SelectInput
                                title={_("kpi_measurement_unit")}
                                shape="circle"
                                className={selectInputClass}
                                value={formData.measurement_unit_id || ""}
                                name="measurement_unit_id"
                                searchText={_("search")}
                                selectText={_("choose")}
                                onChange={handleChange}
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
