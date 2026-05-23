// Libraries
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";

// Context & Validations & Hooks & types
import { useLayout } from "../context/LayoutContext";
import * as validators from "../validations/standardValidations";
import { useStandards, useStandardMutations } from "../hooks/useStandards";
import { Status, StatusTranslationKey } from "../types/enums";

// Components
import Text from "../components/ui/Text";
import Button from "../components/ui/Button";
import TextInput from "../components/ui/TextInput";
import NumberInput from "../components/ui/NumberInput";
import SelectInput from "../components/ui/SelectInput";
import TextAreaInput from "../components/ui/TextAreaInput";
import StandardGrid from "../components/domain/StandardGrid";

// --- 1. CONFIG & CONSTANTS ---
const initialForm = {
    code: "",
    name: "",
    name_ar: "",
    weight: 0.0,
    description: "",
    description_ar: "",
    status: "AC",
};
const initialFeedback = {
    code: { state: "default", msg: "" },
    name: { state: "default", msg: "" },
    name_ar: { state: "default", msg: "" },
    weight: { state: "default", msg: "" },
    description: { state: "default", msg: "" },
    description_ar: { state: "default", msg: "" },
    status: { state: "default", msg: "" },
};

export default function Standards() {
    // --- 2. State Management ---
    const { t: _ } = useTranslation();
    const { setIsBlurred } = useLayout();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState(initialForm);
    const [formFeedback, setFormFeedback] = useState(initialFeedback);
    const [exitDirection, setExitDirection] = useState("bottom");

    // --- 3. Data & Mutations ---
    const statusMap = useMemo(() => {
        return Object.values(Status).map((value) => ({
            label: _(StatusTranslationKey[value]),
            value: value,
        }));
    }, [_]);
    const {
        data: standards = [],
        isLoading,
        error,
        refetch: refetchStandards,
        isFetching: isRefetchingStandards,
    } = useStandards();
    const { createMutation, updateMutation, toggleStatusMutation, deleteMutation } =
        useStandardMutations();

    // --- 4. Derived State ---
    const isSaving = createMutation.isPending || updateMutation.isPending;
    const isFetching = isRefetchingStandards;
    const handleRetryAll = async () => {
        // This fires both at the same time and waits for both to settle
        await Promise.all([refetchStandards()]);
    };

    // --- 5. LOOKUPS & MEMOS ---
    const lookupData = useMemo(() => {
        const nameArLookup = new Set(); // To track Arabic names for uniqueness validation
        const nameEnLookup = new Set(); // To track English names for uniqueness validation

        // Pass 1: Process Standards
        standards.forEach((item) => {
            const nameAr = item.name_ar;
            if (nameAr) nameArLookup.add(nameAr.trim().toLowerCase());

            const nameEn = item.name;
            if (nameEn) nameEnLookup.add(nameEn.trim().toLowerCase());
        });

        return { nameEnLookup, nameArLookup };
    }, [standards]);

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

    const checkCode = (isFinal) =>
        runValidation("code", validators.validateCode, formData.code, isFinal, editingItem?.code);
    const checkName = (isFinal) =>
        runValidation(
            "name",
            validators.validateName,
            formData.name,
            isFinal,
            editingItem?.name,
            lookupData.nameEnLookup
        );
    const checkNameAr = (isFinal) =>
        runValidation(
            "name_ar",
            validators.validateNameAr,
            formData.name_ar,
            isFinal,
            editingItem?.name_ar,
            lookupData.nameArLookup
        );
    const checkWeight = (isFinal) =>
        runValidation("weight", validators.validateWeight, formData.weight, isFinal);
    const checkDescription = (isFinal) =>
        runValidation("description", validators.validateDescription, formData.description, isFinal);
    const checkDescriptionAr = (isFinal) =>
        runValidation(
            "description_ar",
            validators.validateDescriptionAr,
            formData.description_ar,
            isFinal
        );
    const checkStatus = (isFinal) =>
        runValidation("status", validators.validateStatus, formData.status, isFinal);

    // --- 8. Handlers ---
    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handlePayload = () => {
        const isEdit = Boolean(editingItem);

        const base = {
            name: formData.name.trim(),
            name_ar: formData.name_ar.trim(),
            weight: parseFloat(formData.weight) || 0,
            description: formData.description.trim(),
            description_ar: formData.description_ar.trim(),
            status: formData.status,
        };

        if (!isEdit) {
            base.maturity_level_ar = "منخفض";
            base.maturity_level = "LOW";
            if (formData.code.trim()) base.code = formData.code.trim();
            return base;
        }
        base.code = formData.code.trim();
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
            checkCode(true),
            checkName(true),
            checkNameAr(true),
            checkWeight(true),
            checkDescription(true),
            checkDescriptionAr(true),
            checkStatus(true),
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
            updateMutation.mutate({ code: editingItem.code, payload }, mutationOptions); // calling update
        else createMutation.mutate(payload, mutationOptions); // calling create
    };

    const handleToggleStatus = (code, nextStatus) =>
        toggleStatusMutation.mutate({ code, nextStatus });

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
            code: item.code,
            name: item.name,
            name_ar: item.name_ar,
            weight: item.weight.toString(),
            description: item.description,
            description_ar: item.description_ar,
            status: item.status,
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

    const handleDelete = (code) => deleteMutation.mutate(code);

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
                            {_("standards_title")}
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
                        {_("add_standard")}
                    </Button>
                </section>
                <section className="w-full">
                    <StandardGrid
                        data={standards}
                        loading={isLoading}
                        error={error ? error.message : null}
                        fetching={isFetching}
                        retry={handleRetryAll}
                        onEdit={handleEditModal}
                        onUpdateStatus={handleToggleStatus}
                        onDelete={handleDelete}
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
                            {editingItem ? _("edit_standard") : _("add_standard")}
                        </Text>
                    </div>

                    <form
                        className="flex-1 overflow-y-auto px-8 custom-scrollbar"
                        onSubmit={(e) => handleSave(e, true)}
                    >
                        <div className="space-y-3 pb-4">
                            <TextInput
                                title={_("standard_code")}
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={"CRIT-0001"}
                                maxLength={9}
                                value={formData.code}
                                state={formFeedback.code.state}
                                message={formFeedback.code.msg}
                                onChange={(e) => handleChange("code", e.target.value)}
                                onBlur={() => checkCode(false)}
                            />

                            <TextInput
                                title={_("standard_en_name")}
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={"Egypt Vision 2030"}
                                maxLength={20}
                                value={formData.name}
                                state={formFeedback.name.state}
                                message={formFeedback.name.msg}
                                onChange={(e) => handleChange("name", e.target.value)}
                                onBlur={() => checkName(false)}
                            />

                            <TextInput
                                title={_("standard_ar_name")}
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={"رؤية مصر 2030"}
                                maxLength={20}
                                value={formData.name_ar}
                                state={formFeedback.name_ar.state}
                                message={formFeedback.name_ar.msg}
                                onChange={(e) => handleChange("name_ar", e.target.value)}
                                onBlur={() => checkNameAr(false)}
                            />

                            <NumberInput
                                title={_("standard_weight")}
                                shape="circle"
                                className="px-4 py-2"
                                step={0.05}
                                max={1.0}
                                min={0.0}
                                value={formData.weight}
                                state={formFeedback.weight.state}
                                message={formFeedback.weight.msg}
                                onChange={(e) => handleChange("weight", e.target.value)}
                                onBlur={() => checkWeight(false)}
                            />

                            <SelectInput
                                title={_("standard_status")}
                                shape="circle"
                                className="px-4 py-2"
                                searchText={_("search")}
                                value={formData.status}
                                state={formFeedback.status.state}
                                message={formFeedback.status.msg}
                                onChange={(e) => handleChange("status", e.target.value)}
                                options={statusMap}
                                onBlur={() => checkStatus(false)}
                            />

                            <TextAreaInput
                                title={_("standard_en_description")}
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={""}
                                maxLength={50}
                                value={formData.description}
                                state={formFeedback.description.state}
                                message={formFeedback.description.msg}
                                onChange={(e) => handleChange("description", e.target.value)}
                                onBlur={() => checkDescription(false)}
                            />

                            <TextAreaInput
                                title={_("standard_ar_description")}
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={""}
                                maxLength={50}
                                value={formData.description_ar}
                                state={formFeedback.description_ar.state}
                                message={formFeedback.description_ar.msg}
                                onChange={(e) => handleChange("description_ar", e.target.value)}
                                onBlur={() => checkDescriptionAr(false)}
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
