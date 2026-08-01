import { TTestimonial } from "./types";

export async function getTestimonials(): Promise<TTestimonial[]> {
  const host = process.env.HOST_API;

  if (!host) {
    console.error("HOST_API belum diatur");
    return [];
  }

  try {
    const res = await fetch(`${host}/api/testimonials`, {
      method: "GET",
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Testimonials API error:", res.status);
      return [];
    }

    const result = await res.json();
    return result.data ?? [];
  } catch (error) {
    console.error("Testimonials fetch error:", error);
    return [];
  }
}
