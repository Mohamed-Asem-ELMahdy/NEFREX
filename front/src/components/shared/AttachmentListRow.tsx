import { BaseAttachment, FileType } from "@/types/Attachment";
import { AttachmentCommandsMap } from "./AttachmentCard";
import { FileText, Image, File, Pencil, Trash, Download, User } from "lucide-react";
import { formatFileSize } from "@/utils/formatters";
import OriginalButton from "../ui/Button";
import { executeCommand } from "@/commands/executeCommand";

type ButtonProps = React.ComponentProps<typeof OriginalButton> & {
    mode?: string;
    variant?: string;
    shape?: string;
    size?: string;
    icon?: unknown;
    children?: React.ReactNode;
};
const Button = OriginalButton as React.FC<ButtonProps>;

const fileIcons: Record<string, React.ReactNode> = {
    [FileType.PDF]: <FileText size={16} className="text-red-500" />,
    [FileType.IMAGE]: <Image size={16} className="text-emerald-500" />,
    [FileType.OTHER]: <File size={16} className="text-gray-500" />,
};

export interface AttachmentListRowProps<T extends BaseAttachment> {
    attachment: T;
    commands: AttachmentCommandsMap<T>;
    renderCustomColumns?: (attachment: T) => React.ReactNode;
}

export default function AttachmentListRow<T extends BaseAttachment>({
    attachment,
    commands,
    renderCustomColumns,
}: AttachmentListRowProps<T>) {
    const icon = fileIcons[attachment.file_type] ?? fileIcons[FileType.OTHER];

    const actions = [
        {
            id: "download",
            icon: Download,
            onClick: () => executeCommand(commands.download, attachment),
            className: "text-gray-400 hover:text-primary-600 hover:bg-primary-50",
        },
        {
            id: "edit",
            icon: Pencil,
            onClick: () => executeCommand(commands.edit, attachment),
            className: "text-gray-400 hover:text-blue-600 hover:bg-blue-50",
        },
        {
            id: "delete",
            icon: Trash,
            onClick: () => executeCommand(commands.delete, attachment),
            className: "text-gray-400 hover:text-red-500 hover:bg-red-50",
        },
    ];

    return (
        <div className="group flex items-center gap-4 px-4 py-3 bg-white rounded-xl ring ring-brand-border hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default">
            {/* File icon */}
            <div className="shrink-0 w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-primary-50 transition-colors">
                {icon}
            </div>

            {/* Name + description */}
            <div className="flex-1 min-w-0">
                <p
                    className="text-sm font-semibold text-gray-800 truncate group-hover:text-primary-600 transition-colors"
                    title={attachment.display_name}
                >
                    {attachment.display_name || "Untitled"}
                </p>
                <p
                    className="text-[11px] text-gray-400 truncate"
                    title={attachment.description || attachment.description_ar}
                >
                    {attachment.description || attachment.description_ar || "No description"}
                </p>
            </div>

            {/* Custom columns */}
            {renderCustomColumns && renderCustomColumns(attachment)}

            {/* Uploader */}
            <div className="hidden lg:flex items-center gap-1 text-[11px] text-gray-500 min-w-[80px]">
                <User size={12} />
                <span>{attachment.uploaded_by?.username || "—"}</span>
            </div>

            {/* Size */}
            <span className="hidden sm:block text-[11px] text-gray-400 min-w-[60px] text-right">
                {formatFileSize(attachment.file_size)}
            </span>

            {/* Date */}
            <span className="hidden md:block text-[11px] text-gray-400 min-w-[80px] text-right">
                {new Date(attachment.uploaded_at).toLocaleDateString()}
            </span>

            {/* Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {actions.map((action) => (
                    <Button
                        key={action.id}
                        mode="icon"
                        variant="tertiary"
                        size="s"
                        icon={action.icon}
                        onClick={action.onClick}
                        className={action.className}
                    >
                        {null}
                    </Button>
                ))}
            </div>
        </div>
    );
}
