import { TCategory } from "../Categories/types";
import { TCity } from "../Cities/types";
import { TKitchen } from "../kitchen/types";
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