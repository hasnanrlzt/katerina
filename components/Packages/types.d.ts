import { TCategory } from "../Categories/types";

export type TShow = "popular" | "newest";

export type TPackage = {
                    "id" : number;
                    "name": string;
                    "slug": string;
                    "thumbnail": string;
                    "about": string;
                    "is_popular": 0 | 1,
                    "category": TCategory,
                    "city": {},
                    "kitchen": {},
                    "tiers": [],
}