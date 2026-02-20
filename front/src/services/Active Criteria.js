export const activeCriteria = async () => {
    const response = await fetch("/api/data.json");

    if (!response.ok) {
        throw new Error("Network response was not ok");
    }

    return response.json();
};
