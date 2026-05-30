import {
    BaseAttachment,
    BaseAttachmentUploadPayload,
    BaseAttachmentUpdatePayload,
    BaseAttachmentFilters,
    AttachmentViewMode,
    FileType,
} from "./Attachment";

export { FileType };
export type ReportViewMode = AttachmentViewMode;

export type ReportResponse = BaseAttachment & {
    report_date: string | null;
};

export type ReportUploadPayload = BaseAttachmentUploadPayload & {
    report_date?: string | null;
};

export type ReportUpdatePayload = BaseAttachmentUpdatePayload & {
    report_date?: string | null;
};

export type ReportFilters = BaseAttachmentFilters;

export type ReportFormData = {
    id?: string;
    file?: File | null;
    display_name?: string;
    description?: string;
    description_ar?: string;
    file_type?: string;
    report_date?: string | null;
};
