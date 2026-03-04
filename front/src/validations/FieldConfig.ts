/**
 * @description Validator is a function that validates a value
 * @param value - The value to validate
 * @param _ - The translation function
 * @returns The error message if the value is invalid, otherwise null
 */
export type Validator<T> = (value: T, _?: (key: string) => string) => string | null;

/**
 * @description FieldConfig is a type for the field configuration
 * @param label - The label of the field
 * @param validate - The validator function
 */
export interface FieldConfig<T> {
    label: string;
    validate: Validator<T>;
}
