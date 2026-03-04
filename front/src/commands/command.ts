export type Command<T> = {
    execute: (item: T) => Promise<void> | void | Promise<T> | T;
    requiresConfirmation?: boolean;
    confirmMessage?: (item: T) => string;
};
