export enum Status {
    ACTIVE = "AC",
    INACTIVE = "NA",
    PENDING = "PN",
}

export const StatusTranslationKey: Record<Status, string> = {
    [Status.ACTIVE]: "active",
    [Status.INACTIVE]: "inactive",
    [Status.PENDING]: "pending",
};
