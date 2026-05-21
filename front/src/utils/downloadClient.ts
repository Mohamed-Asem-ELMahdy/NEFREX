import { fetchClient } from "./fetchClient";

export const downloadClient = async (fileUrl: string, displayName: string) => {
    const blob = await fetchClient(fileUrl, {
        method: "GET",
        responseType: "blob",
    });
    const localUrl = window.URL.createObjectURL(blob as Blob);
    const link = document.createElement("a");
    link.href = localUrl;
    link.setAttribute("download", displayName || "downloaded_file");
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(localUrl);
};
