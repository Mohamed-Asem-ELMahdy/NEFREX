import { Command } from "./command";

export const executeCommand = <T>(cmd: Command<T>, entity: T) => {
    if (cmd.requiresConfirmation) {
        const message = cmd.confirmMessage?.(entity) ?? "Are you sure?";
        if (window.confirm(message)) cmd.execute(entity);
    } else {
        cmd.execute(entity);
    }
};
