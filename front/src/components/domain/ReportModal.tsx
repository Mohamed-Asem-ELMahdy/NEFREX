import { useTranslation } from "react-i18next";
import { ReportFormData } from "@/types/Report";
import { FileType } from "@/types/Attachment";
import { ReportConfig, validateReportForm } from "@/validations/ReportValidator";
import { BaseEntityModalProps, CustomChangeEvent } from "@/types/common";
import { FieldConfig } from "@/validations/FieldConfig";
import AttachmentModal from "../shared/AttachmentModal";
import DateTimeInput from "../ui/DateTimeInput";

const getToday = () => new Date().toISOString().split("T")[0];

const defaultState: Partial<ReportFormData> = {
    file_type: FileType.OTHER,
    report_date: getToday(),
};

export type ReportModalProps = BaseEntityModalProps<ReportFormData> & {
    isEditing?: boolean;
};

export default function ReportModal({
    isOpen,
    onClose,
    onSave,
    initialData,
    isEditing = false,
}: ReportModalProps) {
    const { t: _ } = useTranslation();

    return (
        <AttachmentModal<ReportFormData>
            isOpen={isOpen}
            onClose={onClose}
            onSave={onSave}
            initialData={initialData}
            isEditing={isEditing}
            title={isEditing ? _!("edit_report") : _!("upload_report")}
            validateConfig={ReportConfig as Record<keyof ReportFormData, FieldConfig<unknown>>}
            validate={(data) => validateReportForm(data, _, isEditing)}
            defaultState={defaultState}
            renderCustomFields={(formData, handleChange, errors) => (
                <div className="space-y-2">
                    <DateTimeInput
                        title={_("report_date")}
                        shape="circle"
                        dateOnly={true}
                        value={formData.report_date || ""}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleChange({
                                target: { name: "report_date", value: e.target.value },
                            } as CustomChangeEvent)
                        }
                        state={errors.report_date ? "error" : "default"}
                        message={errors.report_date}
                        placeholder={_("report_date") || "Report Date"}
                        className="px-4 py-2"
                        onBlur={() => {}}
                    />
                </div>
            )}
        />
    );
}
