// Libraries
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";

// Validations & Hooks
import * as validators from "../validations/capabilityValidations";
import { useStandards } from "../hooks/useStandards";
import { useCapabilities, useCapabilityMutations } from "../hooks/useCapabilities";

// Components
import Text from "../components/ui/Text";
import Button from "../components/ui/Button";
import Checkbox from "../components/ui/Checkbox";
import TextInput from "../components/ui/TextInput";
import NumberInput from "../components/ui/NumberInput";
import SelectInput from "../components/ui/SelectInput";
import TextAreaInput from "../components/ui/TextAreaInput";
import CapabilityGrid from "../components/domain/CapabilityGrid";

// --- 1. CONFIG & CONSTANTS ---
const initialForm = {
    code: "",
    name: "",
    standard: "",
    weight: "",
    maturity: "",
    desc: "",
    active: true,
};
const initialFeedback = {
    code: { state: "default", msg: "" },
    name: { state: "default", msg: "" },
    standard: { state: "default", msg: "" },
    weight: { state: "default", msg: "" },
    maturity: { state: "default", msg: "" },
    desc: { state: "default", msg: "" },
};

export default function Capabilities() {
    // --- 2. State Management ---
    const { t: _ } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isStandardLocked, setIsStandardLocked] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState(initialForm);
    const [formFeedback, setFormFeedback] = useState(initialFeedback);
    const [exitDirection, setExitDirection] = useState("bottom");

    // --- 3. Data & Mutations ---
    const maturityMap = [
        { label: _("maturity_low"), value: "LOW" },
        { label: _("maturity_medium"), value: "MEDIUM" },
        { label: _("maturity_high"), value: "HIGH" },
    ];
    const { data: standards = [], isLoading: isStandardsLoading } = useStandards();
    const { data: capabilities = [], isLoading: isCapabilitiesLoading, error } = useCapabilities();
    const { createMutation, updateMutation, toggleStatusMutation } = useCapabilityMutations(); //, deleteMutation

    // --- 4. Derived State ---
    const isSaving = createMutation.isPending || updateMutation.isPending;
    const isInitialLoading = isStandardsLoading || isCapabilitiesLoading;

    // --- 5. LOOKUPS & MEMOS ---
    // Format standards for the SelectInput dropdown
    const formattedStandards = useMemo(
        () => standards.filter((s) => s.is_active).map((s) => ({ label: s.name, value: s.code })),
        [standards]
    );

    // Set of active names for validation
    const activeStandardsNames = useMemo(
        () => new Set(standards.filter((s) => s.is_active).map((s) => s.name)),
        [standards]
    );

    const nameLookup = useMemo(
        () => new Set(capabilities.map((item) => item.name.trim().toLowerCase())),
        [capabilities]
    );

    // --- 6. EFFECTS ---
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") {
                setIsModalOpen(false);
                setEditingItem(null);
                setIsStandardLocked(false);
                setFormData(initialForm);
                setFormFeedback(initialFeedback);
            }
        };
        if (isModalOpen) window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [isModalOpen]);

    // --- 7. VALIDATION LOGIC ---
    const runValidation = async (field, validator, ...args) => {
        const result = await validator(_, ...args); // args here is [value, isFinal, extraParam1, ...]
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
            nameLookup
        );
    const checkStandard = (isFinal) =>
        runValidation("standard", validators.validateStandard, formData.standard, isFinal);
    const checkWeight = (isFinal) =>
        runValidation("weight", validators.validateWeight, formData.weight, isFinal);
    const checkMaturity = (isFinal) =>
        runValidation("maturity", validators.validateMaturity, formData.maturity, isFinal);
    const checkDesc = (isFinal) =>
        runValidation("desc", validators.validateDesc, formData.desc, isFinal);

    // --- 8. HANDLERS ---
    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSave = async (e, shouldClose = true) => {
        if (e) e.preventDefault();

        const results = await Promise.all([
            checkCode(true),
            checkName(true),
            checkStandard(true),
            checkWeight(true),
            checkMaturity(true),
            checkDesc(true),
        ]);
        if (!results.every(Boolean)) return;

        const isEdit = Boolean(editingItem);

        const getPayload = () => {
            const base = {
                name: formData.name.trim(),
                criterion_code: formData.standard,
                weight: parseFloat(formData.weight) || 0,
                maturity_level: formData.maturity || "LOW",
                description: formData.desc.trim(),
                is_active: formData.active,
            };

            if (!isEdit) {
                if (formData.code.trim()) base.code = formData.code.trim();
                return base;
            }
            base.code = formData.code.trim();
            // Filter unchanged fields
            return Object.fromEntries(
                Object.entries(base).filter(([key, value]) => {
                    const originalValue =
                        key === "criterion_code"
                            ? editingItem.criterion.code
                            : key === "maturity_level"
                              ? editingItem.maturity
                              : key === "is_active"
                                ? editingItem.active
                                : key === "description"
                                  ? editingItem.desc
                                  : editingItem[key];
                    return value !== originalValue;
                })
            );
        };
        const payload = getPayload();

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
                        setIsStandardLocked(false);
                        setFormData(initialForm);
                        setFormFeedback(initialFeedback);
                        setExitDirection("bottom");
                    }, 500);
                } else {
                    // Reset form but keep modal open for "Add Another"
                    setFormData({ ...initialForm, standard: formData.standard });
                    setFormFeedback(initialFeedback);
                    setEditingItem(null);
                }
            },
        };

        if (isEdit)
            updateMutation.mutate({ code: editingItem.code, payload }, mutationOptions); // calling update
        else createMutation.mutate(payload, mutationOptions); // calling create
    };

    const handleToggleStatus = (item) => toggleStatusMutation.mutate(item);

    const handleAddModal = (criterionCode = null) => {
        setExitDirection("bottom");
        setEditingItem(null);
        setFormFeedback(initialFeedback);
        // Determine the standard:
        // 1. If criterionCode is passed (from Grid) use it.
        // 2. If we are already locked (Add Another), keep the current standard.
        // 3. Otherwise, empty string.
        const activeStandard = criterionCode || (isStandardLocked ? formData.standard : "");

        setFormData({ ...initialForm, standard: activeStandard });
        setIsStandardLocked(!!activeStandard);
        setIsModalOpen(true);
    };

    const handleEditModal = (item) => {
        setEditingItem(item);
        setFormData({
            code: item.code,
            name: item.name,
            standard: item.criterion.code,
            weight: item.weight.toString(),
            maturity: item.maturity_level,
            desc: item.description,
            active: item.is_active,
        });
        setIsModalOpen(true);
    };

    const handleDismiss = () => {
        setExitDirection("bottom");
        setIsModalOpen(false);
        setEditingItem(null);
        setIsStandardLocked(false);
        setFormData(initialForm);
        setFormFeedback(initialFeedback);
    };

    const handleDelete = async (code) => {
        console.log(code); // temporary istead of deleteMutation.mutate(code);
    };

    // --- 9. ANIMATION HELPERS ---
    const backdropClasses = isModalOpen ? "opacity-100 visible" : "opacity-0 invisible";

    const modalClasses = isModalOpen
        ? "translate-y-0 opacity-100"
        : exitDirection === "top"
          ? "-translate-y-20 opacity-0"
          : "translate-y-20 opacity-0";

    return (
        <div>
            <div
                className={`max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-8 transition-all duration-300 ${isModalOpen ? "blur-sm scale-[0.98] pointer-events-none" : "blur-0 scale-100"}`}
            >
                <section className="flex justify-between items-center">
                    <div>
                        <Text align="right" variant="title1" weight="bold">
                            {_("capabilities_title")}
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
                        {_("add_capability")}
                    </Button>
                </section>
                <section className="w-full">
                    <CapabilityGrid
                        data={capabilities}
                        loading={isInitialLoading}
                        error={error ? error.message : null}
                        onEdit={handleEditModal}
                        onToggleActive={handleToggleStatus}
                        activeStandards={activeStandardsNames}
                        onAddLocal={handleAddModal}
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
                            {editingItem ? _("edit_capability") : _("add_capability")}
                        </Text>
                    </div>

                    <form
                        className="flex-1 overflow-y-auto px-8 custom-scrollbar"
                        onSubmit={(e) => handleSave(e, true)}
                    >
                        <div className="space-y-3 pb-4">
                            <TextInput
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={_("code_opt")}
                                maxLength={8}
                                value={formData.code}
                                state={formFeedback.code.state}
                                message={formFeedback.code.msg}
                                onChange={(e) => handleChange("code", e.target.value)}
                                onBlur={() => checkCode(false)}
                            />

                            <TextInput
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={_("name")}
                                maxLength={20}
                                value={formData.name}
                                state={formFeedback.name.state}
                                message={formFeedback.name.msg}
                                onChange={(e) => handleChange("name", e.target.value)}
                                onBlur={() => checkName(false)}
                            />

                            <SelectInput
                                shape="circle"
                                className="px-4 py-2"
                                searchText={_("search")}
                                selectText={_("standard_label")}
                                value={formData.standard}
                                state={formFeedback.standard.state}
                                message={formFeedback.standard.msg}
                                onChange={(e) => handleChange("standard", e.target.value)}
                                options={formattedStandards}
                                onBlur={() => checkStandard(false)}
                                disabled={isStandardLocked}
                            />

                            <NumberInput
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={_("weight_def")}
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
                                shape="circle"
                                className="px-4 py-2"
                                searchText={_("search")}
                                selectText={_("maturity_def")}
                                value={formData.maturity}
                                state={formFeedback.maturity.state}
                                message={formFeedback.maturity.msg}
                                onChange={(e) => handleChange("maturity", e.target.value)}
                                options={maturityMap}
                                onBlur={() => checkMaturity(false)}
                            />

                            <TextAreaInput
                                shape="circle"
                                className="px-4 py-2"
                                placeholder={_("desc_opt")}
                                maxLength={50}
                                value={formData.desc}
                                state={formFeedback.desc.state}
                                message={formFeedback.desc.msg}
                                onChange={(e) => handleChange("desc", e.target.value)}
                                onBlur={() => checkDesc(false)}
                            />

                            <Checkbox
                                shape="circle"
                                className="px-4 py-2"
                                value={true}
                                selected={formData.active}
                                onClick={() => handleChange("active", !formData.active)}
                            >
                                {formData.active ? _("active") : _("inactive")}
                            </Checkbox>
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
