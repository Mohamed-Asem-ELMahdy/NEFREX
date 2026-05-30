import { useTranslation } from "react-i18next";
import { FormModal } from "./FormModal";
import { FileType } from "@/types/Attachment";
import { BaseEntityModalProps, CustomChangeEvent } from "@/types/common";
import { FieldConfig } from "@/validations/FieldConfig";
import OriginalTextInput from "../ui/TextInput";
import OriginalTextAreaInput from "../ui/TextAreaInput";
import OriginalSelectInput from "../ui/SelectInput";
import OriginalButton from "../ui/Button";
import { SelectOption } from "@/types/common";
import { useRef, useState } from "react";
import { Upload, FileText, X } from "lucide-react";
import { getDisplayName } from "@/utils/evidence";

type TextInputProps = React.ComponentProps<typeof OriginalTextInput> & {
    title?: string;
    shape?: string;
    state?: string;
    message?: string;
    onBlur?: () => void;
};
const TextInput = OriginalTextInput as React.FC<TextInputProps>;

type TextAreaInputProps = React.ComponentProps<typeof OriginalTextAreaInput> & {
    title?: string;
    shape?: string;
    state?: string;
    message?: string;
    onBlur?: () => void;
};
const TextAreaInput = OriginalTextAreaInput as React.FC<TextAreaInputProps>;

type SelectInputProps = Omit<React.ComponentProps<typeof OriginalSelectInput>, "options"> & {
    title?: string;
    options: SelectOption[];
    shape?: string;
    state?: string;
    message?: string;
    onBlur?: () => void;
};
const SelectInput = OriginalSelectInput as React.FC<SelectInputProps>;

type ButtonProps = React.ComponentProps<typeof OriginalButton> & {
    mode?: string;
    variant?: string;
    shape?: string;
    size?: string;
    icon?: unknown;
    children?: React.ReactNode;
};
const Button = OriginalButton as React.FC<ButtonProps>;

const textInputClass = "px-4 py-2";
const textAreaInputClass = "px-4 py-2";
const selectInputClass = "px-4 py-2";

const fileTypeOptions: SelectOption[] = Object.values(FileType).map((ft) => ({
    value: ft,
    label: ft,
}));

export type AttachmentModalProps<T extends Record<string, unknown>> = BaseEntityModalProps<T> & {
    isEditing?: boolean;
    title: string;
    validateConfig: Record<keyof T, FieldConfig<unknown>>;
    validate: (data: Partial<T>) => { isValid: boolean; errors: Record<string, string> };
    defaultState: Partial<T>;
    renderCustomFields?: (
        formData: Partial<T>,
        handleChange: (e: CustomChangeEvent | React.ChangeEvent<HTMLInputElement>) => void,
        errors: Record<string, string>
    ) => React.ReactNode;
};

export default function AttachmentModal<T extends Record<string, unknown>>({
    isOpen,
    onClose,
    onSave,
    initialData,
    isEditing = false,
    title,
    validateConfig,
    validate,
    defaultState,
    renderCustomFields,
}: AttachmentModalProps<T>) {
    const { t: _ } = useTranslation();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleClose = () => {
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }
        setPreviewUrl(null);
        setIsDragging(false);
        onClose();
    };
    return (
        <FormModal
            isOpen={isOpen}
            onClose={handleClose}
            onSave={onSave}
            initialData={initialData}
            defaultState={defaultState}
            title={title}
            validateConfig={validateConfig}
            validate={validate}
            renderForm={(formData, handleChange, errors) => {
                const file = formData.file as File | null | undefined;

                const processFile = (selected: File) => {
                    handleChange({ target: { name: "file", value: selected } });
                    handleChange({
                        target: { name: "display_name", value: getDisplayName(selected.name) },
                    });

                    const ext = selected.name.split(".").pop()?.toLowerCase();
                    if (ext) {
                        let detectedType = FileType.OTHER;
                        if (["pdf"].includes(ext)) detectedType = FileType.PDF;
                        else if (["jpg", "jpeg", "png", "gif", "svg", "webp"].includes(ext)) {
                            detectedType = FileType.IMAGE;
                            if (previewUrl) {
                                URL.revokeObjectURL(previewUrl);
                            }
                            setPreviewUrl(URL.createObjectURL(selected));
                        } else {
                            if (previewUrl) {
                                URL.revokeObjectURL(previewUrl);
                            }
                            setPreviewUrl(null);
                        }

                        handleChange({ target: { name: "file_type", value: detectedType } });
                    }
                };

                const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
                    const selected = e.target.files?.[0];
                    if (selected) processFile(selected);
                };

                const handleDrop = (e: React.DragEvent) => {
                    e.preventDefault();
                    setIsDragging(false);
                    const selected = e.dataTransfer.files?.[0];
                    if (selected) processFile(selected);
                };

                return (
                    <>
                        {/* File picker (only for create) */}
                        {!isEditing && (
                            <div className="space-y-2">
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    onChange={handleFileSelect}
                                    className="hidden"
                                    id="attachment-file-input"
                                />
                                {file ? (
                                    <div className="flex items-center gap-3 p-3 bg-primary-50/50 rounded-xl border border-primary-100 group/file">
                                        {previewUrl ? (
                                            <div className="w-10 h-10 rounded-lg overflow-hidden border border-primary-200 bg-white">
                                                <img
                                                    src={previewUrl}
                                                    alt="Preview"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ) : (
                                            <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center border border-primary-200">
                                                <FileText size={20} className="text-primary-600" />
                                            </div>
                                        )}
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-primary-900 truncate">
                                                {file.name}
                                            </p>
                                            <p className="text-[11px] font-medium text-primary-500">
                                                {(file.size / 1024).toFixed(1)} KB
                                            </p>
                                        </div>
                                        <Button
                                            mode="icon"
                                            variant="tertiary"
                                            size="s"
                                            onClick={() => {
                                                handleChange({
                                                    target: { name: "file", value: null },
                                                });
                                                if (previewUrl) {
                                                    URL.revokeObjectURL(previewUrl);
                                                }
                                                setPreviewUrl(null);
                                                if (fileInputRef.current)
                                                    fileInputRef.current.value = "";
                                            }}
                                            className="text-primary-400 hover:text-red-500 hover:bg-red-50"
                                            icon={X}
                                        >
                                            {null}
                                        </Button>
                                    </div>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        onDragOver={(e) => {
                                            e.preventDefault();
                                            setIsDragging(true);
                                        }}
                                        onDragLeave={(e) => {
                                            e.preventDefault();
                                            setIsDragging(false);
                                        }}
                                        onDrop={handleDrop}
                                        className={`w-full flex flex-col items-center gap-2 p-6 border-2 border-dashed rounded-xl transition-all group cursor-pointer ${
                                            isDragging
                                                ? "border-primary-500 bg-primary-50"
                                                : "border-gray-300 hover:border-primary-400 hover:bg-primary-50/30"
                                        }`}
                                    >
                                        <div
                                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                                                isDragging
                                                    ? "bg-primary-100 text-primary-600"
                                                    : "bg-gray-100 text-gray-400 group-hover:bg-primary-100 group-hover:text-primary-600"
                                            }`}
                                        >
                                            <Upload size={18} />
                                        </div>
                                        <span
                                            className={`text-sm font-medium transition-colors ${
                                                isDragging
                                                    ? "text-primary-600"
                                                    : "text-gray-500 group-hover:text-primary-600"
                                            }`}
                                        >
                                            {_("click_to_upload") || "Click to upload a file"}
                                        </span>
                                    </button>
                                )}
                                {errors.file && (
                                    <p className="text-xs text-red-500 mt-1">{errors.file}</p>
                                )}
                            </div>
                        )}

                        {/* Display name */}
                        <div className="space-y-2">
                            <TextInput
                                title={_("display_name")}
                                placeholder=""
                                shape="circle"
                                className={textInputClass}
                                value={formData.display_name || ""}
                                name="display_name"
                                onChange={handleChange}
                                state={errors.display_name ? "error" : "default"}
                                message={errors.display_name}
                                onBlur={() => {}}
                            />
                        </div>

                        {/* File type */}
                        <div className="space-y-2">
                            <SelectInput
                                title={_("file_type")}
                                shape="circle"
                                className={selectInputClass}
                                value={formData.file_type || FileType.OTHER}
                                name="file_type"
                                onChange={handleChange}
                                state={errors.file_type ? "error" : "default"}
                                message={errors.file_type}
                                onBlur={() => {}}
                                options={fileTypeOptions}
                            />
                        </div>

                        {/* Custom fields */}
                        {renderCustomFields && renderCustomFields(formData, handleChange, errors)}

                        {/* Description */}
                        <div className="space-y-2">
                            <TextAreaInput
                                title={_("description_en_optional")}
                                placeholder=""
                                shape="circle"
                                className={textAreaInputClass}
                                value={formData.description || ""}
                                name="description"
                                onChange={handleChange}
                                state={errors.description ? "error" : "default"}
                                message={errors.description}
                                onBlur={() => {}}
                            />
                        </div>

                        {/* Description (Arabic) */}
                        <div className="space-y-2">
                            <TextAreaInput
                                title={_("description_ar_optional")}
                                placeholder=""
                                shape="circle"
                                className={textAreaInputClass}
                                value={formData.description_ar || ""}
                                name="description_ar"
                                onChange={handleChange}
                                state={errors.description_ar ? "error" : "default"}
                                message={errors.description_ar}
                                onBlur={() => {}}
                            />
                        </div>
                    </>
                );
            }}
        />
    );
}
