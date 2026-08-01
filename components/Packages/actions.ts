export async function getPackages() {
    const host = process.env.HOST_API;
    if (!host) {
        console.error("HOST_API belum diatur");
        return [];
    }
    try {
        const res = await fetch(
            `${host}/api/catering-package`,
            {
                method: "GET",
                cache: "no-store",
            });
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

export async function getPackageDetails(packageSlug: string) {
    const host = process.env.HOST_API;
    if (!host) {
        console.error("HOST_API belum diatur");
        return {
            data: null,
            message: "HOST_API missing"
        };
    }
    try {
        const res = await fetch(
            `${host}/api/catering-package/${packageSlug}`,
            {
                method: "GET",
                cache: "no-store",
            });
        if (!res.ok) {
            console.error(
                "API Error:",
                res.status
            );
            return {
                data: null,
                message: "Package not found"
            };}
        const result = await res.json();
        return {
            data: result.data ?? null,
            message: ""
        };
    } catch (error) {
        console.error("Fetch error:", error);
        return {
            data: null,
            message: "Server error"
        };
    }
}

export async function getFilteredPackagesByCityAndCategory(citySlug: string, categorySlug: string) {
    const host = process.env.HOST_API;

    if (!host) {
        console.error("HOST_API belum diatur");
        return [];
    }

    try {
        const res = await fetch(
            `${host}/api/filter/catering-packages?category_slug=${categorySlug}&city_slug=${citySlug}`,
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