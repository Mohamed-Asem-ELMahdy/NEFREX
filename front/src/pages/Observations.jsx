// Libraries
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";

// Context & Validations & Hooks & types
import { useLayout } from "../context/LayoutContext";
import * as validators from "../validations/observationValidations";
import { useAcademicTerms } from "../hooks/useAcademicTerms";
import { useObservations, useObservationMutations } from "../hooks/useObservations";
import { Status, StatusTranslationKey } from "../types/enums";

// Components
import Text from "../components/ui/Text";
import Button from "../components/ui/Button";
import TextInput from "../components/ui/TextInput";
import NumberInput from "../components/ui/NumberInput";
import SelectInput from "../components/ui/SelectInput";
import TextAreaInput from "../components/ui/TextAreaInput";
import ObservationGrid from "../components/domain/ObservationGrid";

// --- 1. CONFIG & CONSTANTS ---
const initialForm = {
    variable: "",
    value: "",
    academic_term: "",
    status: "AC",
    description: "",
    description_ar: "",
};
const initialFeedback = {
    variable: { state: "default", msg: "" },
    value: { state: "default", msg: "" },
    academic_term: { state: "default", msg: "" },
    status: { state: "default", msg: "" },
    description: { state: "default", msg: "" },
    description_ar: { state: "default", msg: "" },
};

export default function Observations() {
    // --- 2. State Management ---
    const { t: _, i18n } = useTranslation();
    const isAr = i18n.language === "ar";
    const { setIsBlurred } = useLayout();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAcademicTermLocked, setIsAcademicTermLocked] = useState(false);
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
        data: academicTerms = [],
        isLoading: isAcademicTermsLoading,
        refetch: refetchAcademicTerms,
        isFetching: isAcademicTermsFetching,
    } = useAcademicTerms();
    const {
        data: observations = [],
        isLoading: isObservationsLoading,
        error,
        refetch: refetchObservations,
        isFetching: isObservationsFetching,
    } = useObservations();
    const { createMutation, updateMutation, toggleStatusMutation, deleteMutation } =
        useObservationMutations();

    // --- 4. Derived State ---
    const isSaving = createMutation.isPending || updateMutation.isPending;
    const isInitialLoading = isObservationsLoading || isAcademicTermsLoading;
    const isRefetching = isObservationsFetching || isAcademicTermsFetching;
    const handleRetryAll = async () => {
        // This fires both at the same time and waits for both to settle
        await Promise.all([refetchAcademicTerms(), refetchObservations()]);
    };

    // --- 5. LOOKUPS & MEMOS ---
    const lookupData = useMemo(() => {
        const formattedAcademicTerms = []; // Format academic terms for the SelectInput dropdown
        const activeAcademicTermsId = new Map(); // To track active academic terms id for grid
        const activeAcademicTermsArNames = new Map(); // To track active academic terms names for grid
        const variableNameLookUp = new Map(); // To track variable names for uniqueness validation

        // Pass 1: Process academic terms
        academicTerms.forEach((s) => {
            if (s.status === "AC") {
                const name = isAr ? s.name_ar : s.name;
                formattedAcademicTerms.push({ label: name, value: s.id });
                activeAcademicTermsId.set(s.name, s.id);
                activeAcademicTermsArNames.set(s.name, s.name_ar);
            }
        });

        // Pass 2: Process observations
        observations.forEach((obs) => {
            if (!activeAcademicTermsId.has(obs.academic_term)) {
                return; // Skip observations whose academic term is not active
            }

            const academicTermId = activeAcademicTermsId.get(obs.academic_term);

            // If we haven't seen this term ID yet, create a new Set
            if (!variableNameLookUp.has(academicTermId)) {
                variableNameLookUp.set(academicTermId, new Set());
            }

            // Add the variable to the Set for that specific term
            variableNameLookUp.get(academicTermId).add(obs.variable.toLowerCase());
        });

        return {
            formattedAcademicTerms,
            activeAcademicTermsId,
            activeAcademicTermsArNames,
            variableNameLookUp,
        };
    }, [observations, academicTerms, isAr]);

    // --- 6. EFFECTS ---
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") {
                setIsModalOpen(false);
                setEditingItem(null);
                setIsAcademicTermLocked(false);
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

    const checkVariable = (isFinal) =>
        runValidation(
            "variable",
            validators.validateVariable,
            formData.variable,
            isFinal,
            editingItem?.variable,
            lookupData.variableNameLookUp.get(formData.academic_term) || new Set()
        );
    const checkValue = (isFinal) =>
        runValidation("value", validators.validateValue, formData.value, isFinal);
    const checkAcademicTerm = (isFinal) =>
        runValidation(
            "academic_term",
            validators.validateAcademicTerm,
            formData.academic_term,
            isFinal
        );
    const checkStatus = (isFinal) =>
        runValidation("status", validators.validateStatus, formData.status, isFinal);
    const checkDescription = (isFinal) =>
        runValidation("description", validators.validateDescription, formData.description, isFinal);
    const checkDescriptionAr = (isFinal) =>
        runValidation(
            "description_ar",
            validators.validateDescriptionAr,
            formData.description_ar,
            isFinal
        );

    // --- 8. Handlers ---
    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handlePayload = () => {
        const isEdit = Boolean(editingItem);

        const base = {
            variable: formData.variable.trim().replace(/\s+/g, "_"),
            value: parseFloat(formData.value),
            academic_term: formData.academic_term,
            status: formData.status,
            description: formData.description.trim(),
            description_ar: formData.description_ar.trim(),
        };

        if (!isEdit) {
            return base;
        }

        // Filter unchanged fields
        return Object.fromEntries(
            Object.entries(base).filter(([key, value]) => {
                const originalValue =
                    key === "academic_term"
                        ? lookupData.activeAcademicTermsId.get(editingItem[key])
                        : editingItem[key];
                return value !== originalValue;
            })
        );
    };

    const handleSave = async (e, shouldClose = true) => {
        if (e) e.preventDefault();

        const results = await Promise.all([
            checkVariable(true),
            checkValue(true),
            checkAcademicTerm(true),
            checkStatus(true),
            checkDescription(true),
            checkDescriptionAr(true),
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
                        setIsAcademicTermLocked(false);
                        setFormData(initialForm);
                        setFormFeedback(initialFeedback);
                        setExitDirection("bottom");
                    }, 500);
                } else {
                    // Reset form but keep modal open for "Add Another"
                    setFormData({ ...initialForm, academic_term: formData.academic_term });
                    setFormFeedback(initialFeedback);
                    setEditingItem(null);
                }
            },
        };

        if (isEdit)
            updateMutation.mutate({ id: editingItem.id, payload }, mutationOptions); // calling update
        else createMutation.mutate(payload, mutationOptions); // calling create
    };

    const handleToggleStatus = (id, nextStatus) => toggleStatusMutation.mutate({ id, nextStatus });

    const handleAddModal = (academicTerm = null) => {
        setExitDirection("bottom");
        setEditingItem(null);
        setFormFeedback(initialFeedback);
        // Determine the academic term:
        // 1. If academic term is passed (from Grid) use it.
        // 2. If we are already locked (Add Another), keep the current academic term.
        // 3. Otherwise, empty string.
        const activeAcademicTerm =
            academicTerm || (isAcademicTermLocked ? formData.academic_term : "");

        setFormData({ ...initialForm, academic_term: activeAcademicTerm });
        setIsAcademicTermLocked(!!activeAcademicTerm);
        setIsModalOpen(true);
    };

    const handleEditModal = (item) => {
        setEditingItem(item);
        setFormData({
            variable: item.variable.replace(/_/g, " "),
            value: item.value.toString(),
            academic_term: lookupData.activeAcademicTermsId.get(item.academic_term),
            status: item.status,
            description: item.description,
            description_ar: item.description_ar,
        });
        setIsModalOpen(true);
    };

    const handleDismiss = () => {
        setExitDirection("bottom");
        setIsModalOpen(false);

        // Wait for the 500ms transition to finish before clearing data
        setTimeout(() => {
            setEditingItem(null);
            setIsAcademicTermLocked(false);
            setFormData(initialForm);
            setFormFeedback(initialFeedback);
        }, 500);
    };

    const handleDelete = async (id) => deleteMutation.mutate(id);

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
                            {_("observations_title")}
                        </Text>
                    </div>
                    <Button
                        variant="primary"
                        size="m"
                        shape="circle"
                        icon={Plus}
                        icon_pos="left"
                        className="transition-transform hover:-translate-y-1"
                        onClick={() => handleAddModal()}
                    >
                        {_("add_observation")}
                    </Button>
                </section>
                <section className="w-full">
                    <ObservationGrid
                        data={observations}
                        loading={isInitialLoading}
                        error={error ? error.message : null}
                        fetching={isRefetching}
                        retry={handleRetryAll}
                        onEdit={handleEditModal}
                        onUpdateStatus={handleToggleStatus}
                        onDelete={handleDelete}
                        activeAcademicTermsId={lookupData.activeAcademicTermsId}
                        activeAcademicTermsArNames={lookupData.activeAcademicTermsArNames}
                        onAddLocal={handleAddModal}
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
                            {editingItem ? _("edit_observation") : _("add_observation")}
                        </Text>
                    </div>

                    <form
                        className="flex-1 overflow-y-auto px-8 custom-scrollbar"
                        onSubmit={(e) => handleSave(e, true)}
                    >
                        <div className="space-y-3 pb-4">
                            <TextInput
                                title={_("observation_variable_name")}
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={"عدد طلاب الدراسات العليا"}
                                maxLength={50}
                                value={formData.variable}
                                state={formFeedback.variable.state}
                                message={formFeedback.variable.msg}
                                onChange={(e) => handleChange("variable", e.target.value)}
                                onBlur={() => checkVariable(false)}
                            />

                            <NumberInput
                                title={_("observation_value")}
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={"30"}
                                step={1}
                                max={100000000}
                                min={0}
                                value={formData.value}
                                state={formFeedback.value.state}
                                message={formFeedback.value.msg}
                                onChange={(e) => handleChange("value", e.target.value)}
                                onBlur={() => checkValue(false)}
                            />

                            <SelectInput
                                title={_("observation_academic_term")}
                                shape="circle"
                                className="px-4 py-2"
                                searchText={_("search")}
                                selectText={_("choose")}
                                value={formData.academic_term}
                                state={formFeedback.academic_term.state}
                                message={formFeedback.academic_term.msg}
                                onChange={(e) => handleChange("academic_term", e.target.value)}
                                options={lookupData.formattedAcademicTerms}
                                onBlur={() => {
                                    checkAcademicTerm(false);
                                    checkVariable(false);
                                }}
                                disabled={isAcademicTermLocked}
                            />

                            <SelectInput
                                title={_("observation_status")}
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

                            <TextAreaInput
                                title={_("observation_en_description")}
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
                                title={_("observation_ar_description")}
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={""}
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
