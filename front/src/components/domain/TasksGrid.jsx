import React from "react";
import { useTranslation } from "react-i18next";
import { Loader2, AlertCircle } from "lucide-react";
import Table from "../ui/Table";

const TasksStatus = ({ label, value, color }) => (
    <div
        className={`pt-3 w-full h-20 rounded-2xl bg-white transition-all duration-300 ease-out shadow-sm hover:shadow-xl hover:-translate-y-2 border-s-4 ${color} hover:ring-inset hover:ring-neutral-300/75 dark:shadow-none`}
    >
        <span className="text-md ms-4">{label}</span>
        <br />
        <strong className="text-xl font-bold ms-4">{value}</strong>
    </div>
);

export default function TasksGrid({
    data,
    loading,
    error,
    fetching,
    retry,
    onEdit,
    onUpdateStatus,
    onDelete,
    userNameConfig,
}) {
    const { t: _, i18n } = useTranslation();
    const isAr = i18n.language === "ar";

    const StatusBadge = ({ value }) => {
        const statusConfig = {
            NA: "text-gray-500",
            AC: "text-green-500",
            IP: "text-violet-500",
            PN: "text-yellow-500",
            CP: "text-blue-500",
            CL: "text-red-500",
        };

        const status = (value || "").toUpperCase();
        const colorClass = statusConfig[status] || "text-gray-500";

        return (
            <div
                className={`flex items-center h-full w-full font-bold text-sm ${colorClass} whitespace-normal`}
            >
                {_(String(value).toLowerCase())}
            </div>
        );
    };

    const userName = ({ value }) => {
        const name = userNameConfig[value] || _("unknown");

        return (
            <div
                className={`flex items-center h-full w-full text-sm text-brand-text-main whitespace-normal`}
            >
                {name}
            </div>
        );
    };

    // console.log(onUpdateStatus);

    const columns = [
        {
            field: isAr ? "description_ar" : "description",
            headerName: _("task_description"),
            type: "text",
            flex: 2,
        }, // Flex 2 makes this column wider
        { field: "related_module", headerName: _("related_module"), type: "translated_text" },
        {
            field: "assigned_by",
            headerName: _("assigned_by"),
            type: "text",
            flex: 1.25,
            cellRenderer: userName,
        },
        {
            field: "assigned_to",
            headerName: _("assigned_to"),
            type: "text",
            flex: 1.25,
            cellRenderer: userName,
        },
        { field: "priority", headerName: _("priority"), type: "translated_text", flex: 1.1 },
        { field: "assigned_at", headerName: _("assigned_at"), type: "dateTime", flex: 1.5 },
        { field: "deadline", headerName: _("deadline"), type: "dateTime", flex: 1.5 },
        {
            field: "status",
            headerName: _("status"),
            type: "translated_text",
            flex: 1.25,
            cellRenderer: StatusBadge,
        },
    ];

    // Loading State UI
    if (loading)
        return (
            <div className="flex flex-col justify-center items-center h-64 text-slate-400 gap-3">
                <Loader2 className="animate-spin text-primary-500" size={32} />
                <p className="text-sm font-medium">{_("loading_data")}</p>
            </div>
        );

    // Error State UI
    if (error)
        return (
            <div className="flex flex-col items-center justify-center h-64 text-red-500 bg-red-50/50 rounded-2xl border border-red-100">
                <AlertCircle size={32} className="mb-2" />
                <p>{_("error_loading")}</p>
                <button
                    onClick={retry}
                    disabled={fetching}
                    className="mt-4 text-sm underline hover:text-red-700"
                >
                    {_("retry")}
                </button>
            </div>
        );

    // Success State with data (The Grid)
    return (
        <div>
            <section className="grid grid-cols-1 md:grid-cols-3 2xl:grid-cols-6 gap-6 mb-6">
                <TasksStatus
                    label={_("na")}
                    value={data?.status_counts?.inactive || 0}
                    color={`border-s-gray-500`}
                />
                <TasksStatus
                    label={_("ac")}
                    value={data?.status_counts?.active || 0}
                    color={`border-s-green-500`}
                />
                <TasksStatus
                    label={_("ip")}
                    value={data?.status_counts?.in_progress || 0}
                    color={`border-s-violet-500`}
                />
                <TasksStatus
                    label={_("pn")}
                    value={data?.status_counts?.pending || 0}
                    color={`border-s-yellow-500`}
                />
                <TasksStatus
                    label={_("cp")}
                    value={data?.status_counts?.completed || 0}
                    color={`border-s-blue-500`}
                />
                <TasksStatus
                    label={_("cl")}
                    value={data?.status_counts?.closed || 0}
                    color={`border-s-red-500`}
                />
            </section>
            <section className="shadow-md hover:shadow-lg overflow-hidden rounded-xl">
                <Table
                    rowData={data.results || []}
                    columnDefinitions={columns}
                    onEdit={(task) => onEdit(task)}
                    onDelete={(task) => onDelete(task.id, task.status)}
                    noDataText={_("no_tasks_to_show")}
                    allowStatusButton={true}
                    statusTransitions={{
                        NA: ["AC"],
                        AC: ["NA"],
                        IP: ["AC"],
                        PN: ["AC"],
                        CP: ["AC"],
                        CL: ["AC"],
                    }}
                    onStatusChange={(task, newStatus) => onUpdateStatus(task, newStatus)}
                />
            </section>
        </div>
    );
}
