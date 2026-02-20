import { formatDistanceToNow } from "date-fns";
import { CheckCircle, FileText, UploadCloud, AlertCircle, Edit, User } from "lucide-react";

const ACTION_TYPES = {
    APPROVAL: "approval",
    REJECTION: "rejection",
    UPLOAD: "upload",
    UPDATE: "update",
    SUBMISSION: "submission",
};

const getActionVisuals = (type) => {
    switch (type) {
        case ACTION_TYPES.APPROVAL:
            return { icon: CheckCircle, color: "text-green-500", bg: "bg-green-500/10" };
        case ACTION_TYPES.REJECTION:
            return { icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10" };
        case ACTION_TYPES.UPLOAD:
            return { icon: UploadCloud, color: "text-blue-500", bg: "bg-blue-500/10" };
        case ACTION_TYPES.UPDATE:
            return { icon: Edit, color: "text-yellow-500", bg: "bg-yellow-500/10" };
        case ACTION_TYPES.SUBMISSION:
            return { icon: FileText, color: "text-purple-500", bg: "bg-purple-500/10" };
        default:
            return { icon: User, color: "text-gray-400", bg: "bg-gray-500/10" };
    }
};

export default function ActivityItem({ activity }) {
    const { user, actionType, description, target, timestamp } = activity;
    const { icon: Icon, color, bg } = getActionVisuals(actionType);

    return (
        <li className="px-6 py-4 hover:bg-neutral-25 transition-colors duration-200 group border-b border-neutral-200 last:border-b-0">
            <div className="flex items-start gap-4">
                {/* Icon / Avatar Wrapper */}
                <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${bg} mt-1`}
                >
                    <Icon className={`w-5 h-5 ${color}`} aria-hidden="true" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-900">
                        {user.name} {description}
                    </p>

                    <a className="text-sm text-primary-500 mt-0.5 truncate hover:underline cursor-pointer">
                        {target}
                    </a>

                    <p className="text-xs text-neutral-500 mt-1">
                        {/* a11y: Ensure relative time is understandable */}
                        <time dateTime={timestamp}>
                            {formatDistanceToNow(new Date(timestamp), { addSuffix: true })}
                        </time>
                    </p>
                </div>
            </div>
        </li>
    );
}
