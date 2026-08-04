import { redirect } from "next/navigation";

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


export async function submitInformation(prevState: any, formData:FormData) {
    const name = formData.get("name")
    const email = formData.get("email")
    const phone = formData.get("phone")
    const started_at = formData.get("started_at")
    const slug = formData.get("slug")
    const catering_package_id = formData.get("catering_package_id")
    const catering_tier_id = formData.get("catering_tier_id")
    const tierId = formData.get("tierId")

    if(name === "") {
        return {
            message: "Please input your name",
            field: "name"
        }
    }
    if(email === "") {
        return {
            message: "Please input your email",
            field: "email"
        }
    }
    if(phone === "") {
        return {
            message: "Please input your phone",
            field: "phone"
        }
    }
    if(started_at === "") {
        return {
            message: "Please chose the date",
            field: "started_at"
        }
    }
    

    // return redirect(`/packages/${slug}/shipping?tier=${catering_tier_id}`);
    return {
        message: "Next step",
        field: "",
        data: [
            slug,
            name,
            email,
            phone,
            started_at,
            catering_package_id,
            catering_tier_id,
            tierId,
        ]
    }

}