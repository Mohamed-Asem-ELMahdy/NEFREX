import i18n from "@/i18n";

export function localize<T>(object: T, field: keyof T) {
    const lang = i18n.language;
    const localizedField = `${String(field)}_${lang}` as keyof T;
    if (object[localizedField] !== undefined) {
        return object[localizedField];
    }
    return object[field];
}
