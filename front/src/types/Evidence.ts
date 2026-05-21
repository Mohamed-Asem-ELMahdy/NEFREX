import {
    BaseAttachment,
    BaseAttachmentUploadPayload,
    BaseAttachmentUpdatePayload,
    BaseAttachmentFilters,
    AttachmentViewMode,
    FileType,
} from "./Attachment";

export { FileType };
export type EvidenceViewMode = AttachmentViewMode;

export type EvidenceObservation = {
    id: string;
    variable: string;
    value: number;
    description: string;
    description_ar: string;
    academic_term: string; // slug – term name
    created_at: string;
    status: string;
};

export type EvidenceResponse = BaseAttachment & {
    observation: EvidenceObservation | null;
};

export type EvidenceUploadPayload = BaseAttachmentUploadPayload & {
    observation_id?: string | null;
};

export type EvidenceUpdatePayload = BaseAttachmentUpdatePayload & {
    observation_id?: string | null;
};

export type EvidenceFilters = BaseAttachmentFilters & {
    observation_id?: string;
};

export type EvidenceFormData = {
    id?: string;
    file?: File | null;
    display_name?: string;
    description?: string;
    description_ar?: string;
    file_type?: string;
    observation_id?: string;
};
