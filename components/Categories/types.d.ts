import { TPackage } from "../Packages/types";

export type TCategory = {
    "id": number,
    "name": string;
    "slug": string;
    "photo": string;
    "delete_at": string | null;
    "create_at": string;
    "update_at": string;
    "catering_packages": TPackage[];
    "catering_packages_count": number;
}