import { UserListItem } from "@/types/Auth";

export enum FileType {
    PDF = "PDF",
    IMAGE = "Image",
    OTHER = "Other",
}

export type BaseAttachment = {
    id: string;
    file_url: string;
    file_extension: string;
    file_type: FileType;
    display_name: string;
    file_size: number | null;
    description: string;
    description_ar: string;
    uploaded_by: UserListItem | null;
    uploaded_at: string;
    status: string;
};

export type BaseAttachmentUploadPayload = {
    file: File;
    display_name?: string;
    description?: string;
    description_ar?: string;
    file_type?: FileType;
};

export type BaseAttachmentUpdatePayload = {
    display_name?: string;
    description?: string;
    description_ar?: string;
    file_type?: FileType;
};

export type BaseAttachmentFilters = {
    status?: string;
    display_name?: string;
};

export type AttachmentViewMode = "cards" | "list" | "grouped";
