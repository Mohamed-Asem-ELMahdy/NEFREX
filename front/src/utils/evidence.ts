export const getDisplayName = (fileName: string): string => {
    return fileName.split(".").slice(0, -1).join("_");
};
