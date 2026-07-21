export async function getAllCategories() {
    console.log("HOST_API:", process.env.HOST_API);

    try {
        const res = await fetch(
            `${process.env.HOST_API}/api/categories`,
            {
                method: "GET",
                cache: "no-store",
            }
        );

        const result = await res.json();

        return result.data;

    } catch (error) {
        console.error(error);
        return [];
    }
}