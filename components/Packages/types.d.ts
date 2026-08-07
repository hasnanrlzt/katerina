import { TBonus } from "../Bonuses/types";
import { TCategory } from "../Categories/types";
import { TCity } from "../Cities/types";
import { TKitchen } from "../kitchen/types";
import { TTestimonial } from "../Testimonials/types";
import { TTier } from "../Tiers/types";

export type TShow = "popular" | "newest";

export type TPackage = {
  "id" : number;
  "name": string;
  "slug": string;
  "thumbnail": string;
  "about": string;
  "is_popular": 0 | 1,
  "category": TCategory,
  "city": TCity,
  "kitchen": TKitchen,
  "tiers": TTier[],
}

export type TPackageDetails = {
    photos: {"id" : number,
    "photo" : string;
    "catering_package_id" : number;
    "deleted_at" : null | string;
    "created_at" : string;
    "updated_at" : string;
  } [];
  bonuses : TBonus[]
  testimonials : TTestimonial[]
} & TPackage

export type TBookingDetails = {
  id: number;
  name: string;
  email: string;
  phone: string;
  post_code: string;
  city: string;
  address: string;
  notes: string;
  started_at: string;
  ended_at: string;
  booking_trx_id: string;
  price: number;
  total_tax_amount: number;
  total_amount: number;
  delivery_time: string;
  quantity: number;
  duration: number;
  isPaid: 0 | 1 | null;
  proof: string;
  cateringPackage: TPackage;
  CateringTier: TTier;
}