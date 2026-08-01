export async function getAllCategories() {
    try {
        const url = `${process.env.HOST_API}/api/categories`;

        const res = await fetch(url, {
            method: "GET",
            cache: "no-store",
        });

        if (!res.ok) {
            const errorText = await res.text();
            console.error("API ERROR RESPONSE:", errorText);
            return [];
        }

        const result = await res.json();

        return result.data ?? [];

    } catch (error) {
        console.error("FETCH ERROR:", error);
        return [];
    }
}
