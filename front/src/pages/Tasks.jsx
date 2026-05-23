// Libraries
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";

// Context & Validations & Hooks
import { useLayout } from "../context/LayoutContext";
import { useAuth } from "../hooks/useAuth";
import * as validators from "../validations/TasksValidations";
import { useUsers } from "../hooks/useUsers";
import { useTasks, useTaskMutations } from "../hooks/useTasks";

// Components
import Text from "../components/ui/Text";
import Button from "../components/ui/Button";
import DateTimeInput from "../components/ui/DateTimeInput";
import SelectInput from "../components/ui/SelectInput";
import TextAreaInput from "../components/ui/TextAreaInput";
import TasksGrid from "../components/domain/TasksGrid";

// --- 1. CONFIG & CONSTANTS ---
const initialForm = {
    description: "",
    description_ar: "",
    related_module: "",
    deadline: "",
    priority: "L",
    status: "AC",
    assigned_to: "",
};
const initialFeedback = {
    description: { state: "default", msg: "" },
    description_ar: { state: "default", msg: "" },
    related_module: { state: "default", msg: "" },
    deadline: { state: "default", msg: "" },
    priority: { state: "default", msg: "" },
    status: { state: "default", msg: "" },
    assigned_to: { state: "default", msg: "" },
};

export default function Tasks() {
    // --- 2. State Management ---
    const { t: _ } = useTranslation();
    const { setIsBlurred } = useLayout();
    const { user } = useAuth(); // Get the user object from the AuthContext
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState(initialForm);
    const [formFeedback, setFormFeedback] = useState(initialFeedback);
    const [exitDirection, setExitDirection] = useState("bottom");

    // --- 3. Data & Mutations ---
    const modulesMap = [
        { label: _("criteria"), value: "criteria" },
        { label: _("capability"), value: "capability" },
        { label: _("kpi"), value: "kpi" },
        { label: _("observation"), value: "observation" },
        { label: _("academic_term"), value: "academic_term" },
        { label: _("measurement_unit"), value: "measurement_unit" },
    ];

    const priorityMap = [
        { label: _("HIGH"), value: "H" },
        { label: _("MEDIUM"), value: "M" },
        { label: _("LOW"), value: "L" },
    ];

    const statusMap = [
        { label: _("active"), value: "AC" },
        { label: _("inactive"), value: "NA" },
        { label: _("pending"), value: "PN" },
        { label: _("in_progress"), value: "IP" },
        { label: _("completed"), value: "CP" },
        { label: _("closed"), value: "CL" },
    ];

    const {
        data: users = [],
        isLoading: isUsersLoading,
        refetch: refetchUsers,
        isFetching: isRefetchingUsers,
    } = useUsers();
    const {
        data: tasks = [],
        isLoading: isTasksLoading,
        error,
        refetch: refetchTasks,
        isFetching: isRefetchingTasks,
    } = useTasks();
    const { createMutation, updateMutation, toggleStatusMutation, deleteMutation } =
        useTaskMutations();

    // --- 4. Derived State ---
    const isSaving = createMutation.isPending || updateMutation.isPending;
    const isLoading = isUsersLoading || isTasksLoading;
    const isFetching = isRefetchingTasks || isRefetchingUsers;
    const handleRetryAll = async () => {
        // This fires both at the same time and waits for both to settle
        await Promise.all([refetchUsers(), refetchTasks()]);
    };

    // --- 5. LOOKUPS & MEMOS ---
    const lookupUsers = useMemo(() => {
        const formattedUsers = []; // Format users for the SelectInput dropdown
        const userNameById = {}; // Create a lookup object for quick ID-to-name mapping

        users.forEach((user) => {
            formattedUsers.push({ label: user.username, value: user.id });
            userNameById[user.id] = user.username;
        });

        return { formattedUsers, userNameById };
    }, [users]);

    // --- 6. EFFECTS ---
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") {
                setIsModalOpen(false);
                setEditingItem(null);
                setFormData(initialForm);
                setFormFeedback(initialFeedback);
            }
        };
        if (isModalOpen) {
            window.addEventListener("keydown", handleEsc);
            setIsBlurred(true); // Turn on the blur
            document.body.style.overflow = "hidden"; // Disable Scroll
        } else {
            setIsBlurred(false); // Turn off the blur
            document.body.style.overflow = "unset"; // Enable Scroll
        }
        // Cleanup function: runs when the component unmounts
        return () => {
            window.removeEventListener("keydown", handleEsc);
            setIsBlurred(false); // Turn off the blur
            document.body.style.overflow = "unset"; // Enable Scroll
        };
    }, [isModalOpen, setIsBlurred]);

    // --- 7. VALIDATION LOGIC ---
    const runValidation = async (field, validator, ...args) => {
        const result = await validator(_, ...args); // args here is [value, isFinal, ...]
        setFormFeedback((prev) => ({
            ...prev,
            [field]: { state: result.state, msg: result.msg },
        }));
        return result.isValid;
    };

    const checkDescription = (isFinal) =>
        runValidation("description", validators.validateDescription, formData.description, isFinal);
    const checkDescriptionAr = (isFinal) =>
        runValidation(
            "description_ar",
            validators.validateDescriptionAr,
            formData.description_ar,
            isFinal
        );
    const checkRelatedModule = (isFinal) =>
        runValidation(
            "related_module",
            validators.validateRelatedModule,
            formData.related_module,
            isFinal
        );
    const checkDeadline = (isFinal) =>
        runValidation("deadline", validators.validateDeadLine, formData.deadline, isFinal);
    const checkPriority = (isFinal) =>
        runValidation("priority", validators.validatePriority, formData.priority, isFinal);
    const checkStatus = (isFinal) =>
        runValidation("status", validators.validateStatus, formData.status, isFinal);
    const checkAssignedTo = (isFinal) =>
        runValidation("assigned_to", validators.validateAssignedTo, formData.assigned_to, isFinal);

    // --- 8. Handlers ---
    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handlePayload = () => {
        const isEdit = Boolean(editingItem);

        const base = {
            description: formData.description.trim(),
            description_ar: formData.description_ar.trim(),
            related_module: formData.related_module,
            deadline: formData.deadline ? new Date(formData.deadline).toISOString() : null,
            priority: formData.priority || "L",
            status: formData.status || "AC",
            assigned_to: formData.assigned_to,
        };

        if (!isEdit) {
            base.assigned_by = user.user_id; // Set the assigned_by field to the current user's ID
            base.assigned_at = new Date().toISOString();
            return base;
        }

        // Filter unchanged fields
        return Object.fromEntries(
            Object.entries(base).filter(([key, value]) => {
                const originalValue = editingItem[key];
                return value !== originalValue;
            })
        );
    };

    const handleSave = async (e, shouldClose = true) => {
        if (e) e.preventDefault();

        const results = await Promise.all([
            checkDescription(true),
            checkDescriptionAr(true),
            checkRelatedModule(true),
            checkDeadline(true),
            checkPriority(true),
            checkStatus(true),
            checkAssignedTo(true),
        ]);
        if (!results.every(Boolean)) return;

        const isEdit = Boolean(editingItem);

        const payload = handlePayload();

        if (Object.keys(payload).length === 0) {
            setIsModalOpen(false);
            return;
        }

        const mutationOptions = {
            onSuccess: () => {
                if (shouldClose) {
                    // close the form for "add , cancel"
                    setExitDirection("top");
                    setIsModalOpen(false);
                    setTimeout(() => {
                        // Resetting state after animation duration
                        setEditingItem(null);
                        setFormData(initialForm);
                        setFormFeedback(initialFeedback);
                        setExitDirection("bottom");
                    }, 500);
                } else {
                    // Reset form but keep modal open for "Add Another"
                    setFormData(initialForm);
                    setFormFeedback(initialFeedback);
                    setEditingItem(null);
                }
            },
        };

        if (isEdit)
            updateMutation.mutate(
                { id: editingItem.id, payload, currentStatus: editingItem.status },
                mutationOptions
            );
        // calling update
        else createMutation.mutate(payload, mutationOptions); // calling create
    };

    const handleToggleStatus = (task, nextStatus) =>
        toggleStatusMutation.mutate({ id: task.id, nextStatus, currentStatus: task.status });

    const handleAddModal = () => {
        setExitDirection("bottom");
        setEditingItem(null);
        setFormData(initialForm);
        setFormFeedback(initialFeedback);
        setIsModalOpen(true);
    };

    const handleEditModal = (item) => {
        setEditingItem(item);
        setFormData({
            description: item.description,
            description_ar: item.description_ar,
            related_module: item.related_module,
            deadline: item.deadline,
            priority: item.priority,
            status: item.status,
            assigned_to: item.assigned_to,
        });
        setIsModalOpen(true);
    };

    const handleDismiss = () => {
        setExitDirection("bottom");
        setIsModalOpen(false);

        // Wait for the 500ms transition to finish before clearing data
        setTimeout(() => {
            setEditingItem(null);
            setFormData(initialForm);
            setFormFeedback(initialFeedback);
        }, 500);
    };

    const handleDelete = (id, status) => deleteMutation.mutate({ id, status });

    // --- 9. ANIMATION HELPERS ---
    const backdropClasses = isModalOpen // We use these classes to control the entry and exit
        ? "opacity-100 visible"
        : "opacity-0 invisible";

    const modalClasses = isModalOpen
        ? "translate-y-0 opacity-100" // Final position (center)
        : exitDirection === "top"
          ? "-translate-y-20 opacity-0" // Exit to top
          : " translate-y-20 opacity-0"; // Entry/Exit from bottom

    return (
        <div>
            <div
                className={`w-full mx-auto px-4 md:px-8 py-4 space-y-8 transition-all duration-300 ease-out ${isModalOpen ? "blur-sm pointer-events-none" : "blur-0"}`}
            >
                <section className="flex justify-between items-center">
                    <div>
                        <Text align="right" variant="title1" weight="bold">
                            {_("tasks_title")}
                        </Text>
                    </div>
                    <Button
                        variant="primary"
                        size="m"
                        shape="circle"
                        icon={Plus}
                        icon_pos="left"
                        className="transition-transform hover:-translate-y-1"
                        onClick={handleAddModal}
                    >
                        {_("add_task")}
                    </Button>
                </section>
                <section className="w-full">
                    <TasksGrid
                        data={tasks}
                        loading={isLoading}
                        error={error ? error.message : null}
                        fetching={isFetching}
                        retry={handleRetryAll}
                        onEdit={handleEditModal}
                        onUpdateStatus={handleToggleStatus}
                        onDelete={handleDelete}
                        userNameConfig={lookupUsers.userNameById}
                    />
                </section>
            </div>

            <div
                className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-500 ease-out ${backdropClasses}`}
            >
                <div className="absolute inset-0 backdrop-blur-[2px]" onClick={handleDismiss} />

                <div
                    className={`relative bg-white border border-neutral-300 rounded-3xl shadow-2xl w-full max-w-md flex flex-col max-h-[85vh] transition-all duration-500 ease-out transform ${modalClasses}`}
                >
                    <div className="p-8 pb-4">
                        <Text align="right" variant="title1" weight="bold">
                            {editingItem ? _("edit_task") : _("add_task")}
                        </Text>
                    </div>

                    <form
                        className="flex-1 overflow-y-auto px-8 custom-scrollbar"
                        onSubmit={(e) => handleSave(e, true)}
                    >
                        <div className="space-y-3 pb-4">
                            <TextAreaInput
                                title={_("task_en_description")}
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={""}
                                value={formData.description}
                                state={formFeedback.description.state}
                                message={formFeedback.description.msg}
                                onChange={(e) => handleChange("description", e.target.value)}
                                onBlur={() => checkDescription(false)}
                            />

                            <TextAreaInput
                                title={_("task_ar_description")}
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={""}
                                value={formData.description_ar}
                                state={formFeedback.description_ar.state}
                                message={formFeedback.description_ar.msg}
                                onChange={(e) => handleChange("description_ar", e.target.value)}
                                onBlur={() => checkDescriptionAr(false)}
                            />

                            <SelectInput
                                title={_("task_assigned_to")}
                                shape="circle"
                                className="px-4 py-2"
                                searchText={_("search")}
                                selectText={_("choose")}
                                value={formData.assigned_to}
                                state={formFeedback.assigned_to.state}
                                message={formFeedback.assigned_to.msg}
                                onChange={(e) => handleChange("assigned_to", e.target.value)}
                                options={lookupUsers.formattedUsers}
                                onBlur={() => checkAssignedTo(false)}
                            />

                            <SelectInput
                                title={_("task_priority")}
                                shape="circle"
                                className="px-4 py-2"
                                searchText={_("search")}
                                selectText={_("choose")}
                                value={formData.priority}
                                state={formFeedback.priority.state}
                                message={formFeedback.priority.msg}
                                onChange={(e) => handleChange("priority", e.target.value)}
                                options={priorityMap}
                                onBlur={() => checkPriority(false)}
                            />

                            <SelectInput
                                title={_("task_related_module")}
                                shape="circle"
                                className="px-4 py-2"
                                searchText={_("search")}
                                selectText={_("choose")}
                                value={formData.related_module}
                                state={formFeedback.related_module.state}
                                message={formFeedback.related_module.msg}
                                onChange={(e) => handleChange("related_module", e.target.value)}
                                options={modulesMap}
                                onBlur={() => checkRelatedModule(false)}
                            />

                            <SelectInput
                                title={_("task_status")}
                                shape="circle"
                                className="px-4 py-2"
                                searchText={_("search")}
                                selectText={_("choose")}
                                value={formData.status}
                                state={formFeedback.status.state}
                                message={formFeedback.status.msg}
                                onChange={(e) => handleChange("status", e.target.value)}
                                options={statusMap}
                                onBlur={() => checkStatus(false)}
                            />

                            <DateTimeInput
                                title={_("task_deadline")}
                                shape="circle"
                                className="px-4 py-2"
                                value={formData.deadline}
                                state={formFeedback.deadline.state}
                                message={formFeedback.deadline.msg}
                                onChange={(e) => handleChange("deadline", e.target.value)}
                                onBlur={() => checkDeadline(false)}
                            />
                        </div>
                    </form>

                    <div className="p-6 pt-4 border-t border-gray-200 flex flex-col gap-2">
                        <div className="flex items-center gap-2.5">
                            <Button
                                type="button"
                                onClick={(e) => handleSave(e, true)}
                                variant="primary"
                                size="m"
                                shape="radius"
                                className="flex-1"
                                disabled={isSaving}
                            >
                                {isSaving ? _("saving") : _("save")}
                            </Button>

                            {!editingItem && (
                                <Button
                                    type="button"
                                    onClick={(e) => handleSave(e, false)}
                                    variant="primary"
                                    size="m"
                                    shape="radius"
                                    className="flex-1 whitespace-nowrap"
                                    disabled={isSaving}
                                >
                                    {isSaving ? _("saving") : _("save_add_another")}
                                </Button>
                            )}

                            <Button
                                type="button"
                                onClick={handleDismiss}
                                variant="tertiary2"
                                size="m"
                                shape="radius"
                                className="flex-1"
                            >
                                {_("cancel")}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
