// i provided this interface because in comming updates we will need the stored variables to help user write his formula
export interface FormulaFieldProps {
    value: string;
    onChange?: (value: string) => void | Promise<void>;

    // for now we will ignore it but then we won't
    variables?: { name: string; label: string }[];

    error?: string;
    label?: string;
    placeholder?: string;
}
