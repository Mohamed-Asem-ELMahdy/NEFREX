import { BaseAttachment, FileType } from "@/types/Attachment";
import { Command } from "@/commands/command";
import CardShell, { MenuItem } from "./CardShell";
import { FileText, Image, File, Pencil, Trash, Download, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { formatFileSize, timeAgo } from "@/utils/formatters";
import { executeCommand } from "@/commands/executeCommand";
const fileTypeConfig: Record<FileType, { icon: typeof FileText; color: string; bg: string }> = {
    [FileType.PDF]: { icon: FileText, color: "text-red-500", bg: "bg-red-50" },
    [FileType.IMAGE]: { icon: Image, color: "text-emerald-500", bg: "bg-emerald-50" },
    [FileType.OTHER]: { icon: File, color: "text-gray-500", bg: "bg-gray-50" },
};

export type AttachmentCommandsMap<T extends BaseAttachment> = {
    edit: Command<T>;
    delete: Command<T>;
    download: Command<T>;
};

export interface AttachmentCardProps<T extends BaseAttachment> {
    attachment: T;
    commands: AttachmentCommandsMap<T>;
    renderTags?: (attachment: T) => React.ReactNode;
}

export default function AttachmentCard<T extends BaseAttachment>({
    attachment,
    commands,
    renderTags,
}: AttachmentCardProps<T>) {
    const { t: _ } = useTranslation();
    const ft = fileTypeConfig[attachment.file_type as FileType] ?? fileTypeConfig[FileType.OTHER];
    const FileIcon = ft.icon;

    const menuItems: MenuItem[] = [
        {
            label: _("edit"),
            icon: <Pencil size={14} className="text-blue-500" />,
            onClick: () => executeCommand(commands.edit, attachment),
        },
        {
            label: _("download"),
            icon: <Download size={14} className="text-primary-500" />,
            onClick: () => executeCommand(commands.download, attachment),
        },
        {
            label: _("delete"),
            icon: <Trash size={14} className="text-red-500" />,
            className:
                "w-full flex items-center gap-2 px-4 py-2.5 text-xs text-red-500 hover:bg-red-200/50 transition-colors",
            dividerLine: true,
            onClick: () => executeCommand(commands.delete, attachment),
        },
    ];

    return (
        <CardShell menuItems={menuItems} className="h-full">
            {(menu) => (
                <>
                    {/* Thumbnail */}
                    <div
                        className={`relative w-full aspect-[4/3] ${ft.bg} flex items-center justify-center transition-colors duration-300 group-hover:bg-primary-50`}
                    >
                        <FileIcon
                            size={48}
                            strokeWidth={1.2}
                            className={`${ft.color} opacity-60 group-hover:opacity-90 transition-opacity duration-300`}
                        />
                        <span className="absolute top-2.5 start-2.5 text-[9px] font-bold uppercase tracking-wider bg-white/80 backdrop-blur-sm rounded-md px-2 py-0.5 text-gray-500 shadow-sm">
                            {attachment.file_type}
                        </span>
                        <span className="absolute bottom-2.5 start-2.5 text-[9px] font-mono bg-white/80 backdrop-blur-sm rounded-md px-2 py-0.5 text-gray-400">
                            {timeAgo(attachment.uploaded_at)}
                        </span>
                        <span className="absolute bottom-2.5 end-2.5 text-[9px] font-mono bg-white/80 backdrop-blur-sm rounded-md px-2 py-0.5 text-gray-400">
                            {formatFileSize(attachment.file_size)}
                        </span>
                        <div className="absolute top-2 end-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            {menu}
                        </div>
                    </div>

                    {/* Info */}
                    <div className="px-3 pt-2.5 pb-3 flex flex-col gap-1.5">
                        <p
                            className="text-[13px] font-semibold text-gray-800 truncate leading-tight group-hover:text-primary-600 transition-colors"
                            title={attachment.display_name}
                        >
                            {attachment.display_name || "Untitled"}
                        </p>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="inline-flex items-center gap-1 text-[9px] bg-primary-50 text-primary-600 rounded-full px-1.5 py-0.5 font-medium">
                                <User size={9} />
                                {attachment.uploaded_by?.username || "—"}
                            </span>
                            {renderTags && renderTags(attachment)}
                        </div>
                    </div>
                </>
            )}
        </CardShell>
    );
}
