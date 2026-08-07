"use server";

import { redirect } from "next/navigation";

interface File {
    size: number;
    type: string;
    name: string;
    lastModified: number;
}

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
            };
        }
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

export async function submitInformation(prevState: any, formData: FormData) {
    const name = formData.get("name")
    const email = formData.get("email")
    const phone = formData.get("phone")
    const started_at = formData.get("started_at")
    const slug = formData.get("slug")
    const catering_package_id = formData.get("catering_package_id")
    const catering_tier_id = formData.get("catering_tier_id")
    const tierId = formData.get("tierId")

    if (name === "") {
        return {
            message: "Please input your name",
            field: "name"
        }
    }
    if (email === "") {
        return {
            message: "Please input your email",
            field: "email"
        }
    }
    if (phone === "") {
        return {
            message: "Please input your phone",
            field: "phone"
        }
    }
    if (started_at === "") {
        return {
            message: "Please chose the date",
            field: "started_at"
        }
    }


    // return redirect(`/packages/${slug}/shipping?tier=${catering_tier_id}`);
    return {
        message: "Next step",
        field: "",
        data: {
            slug,
            name,
            email,
            phone,
            started_at,
            catering_package_id,
            catering_tier_id,
            tierId,
        }
    }

}

export async function submitShipping(prevState: any, formData: FormData) {
    const address = formData.get("address")
    const post_code = formData.get("post_code")
    const notes = formData.get("notes")
    const slug = formData.get("slug")
    const catering_package_id = formData.get("catering_package_id")
    const catering_tier_id = formData.get("catering_tier_id")
    const tierId = formData.get("tierId")

    if (address === "") {
        return {
            message: "Please input your address",
            field: "address"
        }
    }
    if (post_code === "") {
        return {
            message: "Please input your post code",
            field: "post_code"
        }
    }
    if (notes === "") {
        return {
            message: "Please input your notes",
            field: "notes"
        }
    }

    // return redirect(`/packages/${slug}/shipping?tier=${catering_tier_id}`);
    return {
        message: "Next step",
        field: "",
        data: {
            slug,
            address,
            post_code,
            notes,
            catering_package_id,
            catering_tier_id,
            tierId,
        }
    }

}

export async function submitPayment(prevState: any, formData: FormData) {
    const slug = formData.get("slug") as string;
    const phone = formData.get("phone");
    const proof = formData.get("proof") as File;
    const host = process.env.HOST_API;
    console.log("HOST_API ACTION:", host);

    if (proof.size === 0) {
        return {
            message: "Please select your receipt",
            field: "name"
        }
    }
    try {
        const res = await fetch(
            `${host}/api/booking-transaction`,
            {
                method: "POST",
                body: formData,
            }
        );
        const data = await res.json();

        return {
            message: "next-step",
            field: "",
            data: {
                slug,
                phone,
                booking_trx_id: data.data.booking_trx_id,
            }
        }

    } catch (error: any) {
        console.error("Fetch error:", error.message);
        return {
            message: "Next step",
            field: "toaster",
        }
    };
}

export async function checkBookingByTrxId(booking_trx_id: string, phone: string,) {
    const host = process.env.HOST_API;
    if (!host) {
        console.error("HOST_API belum diatur");
        return {
            data: null,
            message: "HOST_API missing"
        };
    }
    try {
        const formData = new FormData()
        formData.append("booking_trx_id", booking_trx_id)
        formData.append("phone", phone)
        const res = await fetch(
            `${host}/api/check-booking`,
            {
                method: "POST",
                body: formData,
            });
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

export async function navigateOrdersByTrxId(
    prevState: any,
    formData: FormData
) {
    const phone = formData.get("phone") as string;
    const booking_trx_id = formData.get("booking_trx_id") as string;
    const host = process.env.HOST_API;

    if (!phone) {
        return {
            message: "Please add your phone number",
            field: "phone",
        };
    }

    if (!booking_trx_id) {
        return {
            message: "Please add your booking number",
            field: "booking_trx_id",
        };
    }

    try {
        const res = await fetch(
            `${host}/api/check-booking`,
            {
                method: "POST",
                body: formData,
                cache: "no-store",
            }
        );
        if (!res.ok) {
            return {
                message: "Booking or phone not found",
                field: "toaster",
            };
        }
        const result = await res.json();
        if (!result.data) {
            return {
                message: "Booking or phone not found",
                field: "toaster",
            };
        }
        redirect(`/orders/${booking_trx_id}?phone=${phone}`);

    } catch (error: any) {
    if (error.message === "NEXT_REDIRECT") {
        throw error;
    }

    console.error(error);

    return {
        message: "Something went wrong",
        field: "toaster",
    };
}
}