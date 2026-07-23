export async function getAllCategories() {
    console.log("HOST_API:", process.env.HOST_API);

    try {
        const url = `${process.env.HOST_API}/api/categories`;

        console.log("FETCH URL:", url);

        const res = await fetch(url, {
            method: "GET",
            cache: "no-store",
        });

        console.log("STATUS:", res.status);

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

export async function getCategoryDetails(categorySlug : string) {
    console.log("HOST_API:", process.env.HOST_API);

    try {
        const url = `${process.env.HOST_API}/api/category/${categorySlug}`;

        console.log("FETCH URL:", url);

        const res = await fetch(url, {
            method: "GET",
            cache: "no-store",
        });

        console.log("STATUS:", res.status);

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


