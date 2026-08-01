import { redirect } from "next/navigation";
import { TCategory } from "./types";

// export async function getAllCategories() {
//     console.log("HOST_API:", process.env.HOST_API);

//     try {
//         const url = `${process.env.HOST_API}/api/categories`;

//         console.log("FETCH URL:", url);

//         const res = await fetch(url, {
//             method: "GET",
//             cache: "no-store",
//         });

//         console.log("STATUS:", res.status);

//         if (!res.ok) {
//             const errorText = await res.text();
//             console.error("API ERROR RESPONSE:", errorText);
//             return {
//                 data: [],
//                 message: "Failed to fetch categories",
//             };
//         }

//         const result = await res.json();

//         console.log("CATEGORY RESPONSE:", result);

//         return {
//             data: result.data ?? [],
//             message: "",
//         };

//     } catch (error) {
//         console.error("FETCH ERROR:", error);

//         return {
//             data: [],
//             message: "Server error",
//         };
//     }
// }

export async function getAllCategories(): Promise<{
    data: TCategory[];
    message: string;
}> {
    console.log("HOST_API:", process.env.HOST_API);

    try {
        const url = `${process.env.HOST_API}/api/categories`;

        const res = await fetch(url, {
            method: "GET",
            cache: "no-store",
        });

        if (!res.ok) {
            return {
                data: [],
                message: "Failed to fetch categories",
            };
        }

        const result = await res.json();

        return {
            data: result.data ?? [],
            message: "",
        };

    } catch (error) {
        console.error("FETCH ERROR:", error);

        return {
            data: [],
            message: "Server error",
        };
    }
}

export async function getCategoryDetails(categorySlug: string) {
    try {
        const url = `${process.env.HOST_API}/api/category/${categorySlug}`;

        const res = await fetch(url, {
            cache: "no-store",
        });

        console.log("FETCH URL:", url);
        console.log("STATUS:", res.status);

        if (!res.ok) {
            return {
                data: null,
                message: "Category not found",
            };
        }

        const result = await res.json();

        console.log("CATEGORY RESPONSE:", result);

        return {
            data: result.data ?? null,
            message: "",
        };

    } catch (error) {
        console.error(error);

        return {
            data: null,
            message: "Server error",
        };
    }
}

export async function navigateFilterCategories(
    prevState: any,
    formData: FormData
) {
    const category = formData.get("category") as string;
    const city = formData.get("city") as string;

    if (!category) {
        return {
            message: "Choose Category",
            field: "category",
        };
    }

    if (!city) {
        return {
            message: "Choose City",
            field: "city",
        };
    }

    console.log("CATEGORY:", category);
    console.log("CITY:", city);

    redirect(`/categories/${category}?citySlug=${city}`);
}
