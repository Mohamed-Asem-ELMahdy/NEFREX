export interface BaseEntityModalProps<T> {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: Partial<T>) => Promise<void>;
    initialData: Partial<T> | null;
}

export type SelectOption = {
    value: string | number | boolean;
    label: string;
};

export type CustomChangeEvent = {
    target: {
        name: string;
        value: unknown;
        type?: string;
    };
};
