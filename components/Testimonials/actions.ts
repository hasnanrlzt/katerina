// export async function getTestimonials() {
//     const host = process.env.HOST_API;

//     if (!host) {
//         console.error("HOST_API belum diatur");
//         return [];
//     }

//     try {
//         const res = await fetch(
//             `${host}/api/testimonials`,
//             {
//                 method: "GET",
//                 cache: "no-store",
//             }
//         );

//         if (!res.ok) {
//             console.error(
//                 "API Error:",
//                 res.status
//             );
//             return [];
//         }

//         const result = await res.json();

//         return result.data ?? [];

//     } catch (error) {
//         console.error("Fetch error:", error);
//         return [];
//     }
// }

export async function getTestimonials() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_HOST_API}/api/testimonials`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch testimonials");
  }

  return res.json();
}