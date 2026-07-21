export async function getPackages() {
    const host = process.env.HOST_API;

    if (!host) {
        console.error("HOST_API belum diatur");
        return [];
    }

    try {
        const res = await fetch(
            `${host}/api/catering-packages`,
            {
                method: "GET",
                cache: "no-store",
            }
        );

        if (!res.ok) {
            console.error(
                "API Error:",
                res.status
            );
            return [];
        }

        const result = await res.json();

        return result.data ?? [];

    } catch (error) {
        console.error("Fetch error:", error);
        return [];
    }
}