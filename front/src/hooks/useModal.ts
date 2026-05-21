import { useState } from "react";

/**
 * This model is a generic state management hook
 * Handles opening and closing a modal
 * @template T - the type of item being used (e.g. Measurement, Capability...)
 * @example
 * ``` tsx
 * const modal = useModal<Measurement>();
 * // open for creating new item
 * <button onClick={modal.openForCreate}>Add new item</button>
 *
 * // open for editing existing item
 * <button onClick={() => modal.openForEdit(item)}>Edit item</button>
 *
 * // close the modal
 * <button onClick={modal.close}>Close modal</button>
 * ```
 * <Modal
 *  isOpen={modal.isOpen}
 *  onClose={modal.close}
 *  initialData={modal.editingItem}
 * />
 * ```
 */

export const useModal = <T>() => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] = useState<"create" | "edit" | null>(null);
    const [editingItem, setEditingItem] = useState<T | null>(null);

    const openForCreate = (initialItem?: Partial<T>) => {
        setMode("create");
        setIsOpen(true);
        setEditingItem((initialItem as T) || null);
    };

    const openForEdit = (item: T) => {
        setMode("edit");
        setIsOpen(true);
        setEditingItem(item);
    };

    const close = () => {
        setIsOpen(false);
        setMode(null);
        setEditingItem(null);
    };

    return {
        isOpen,
        mode,
        editingItem,
        openForCreate,
        openForEdit,
        close,
    };
};
