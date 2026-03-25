const BASE_URL = "http://127.0.0.1:8000";

export const analyzeCSV = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${BASE_URL}/api/analyze-csv`, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) {
        throw new Error("Failed to analyze CSV");
    }

    return await response.json();
};