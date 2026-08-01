import { TPackage } from "../Packages/types";

export type TCategory = {
    id: number;
    name: string;
    slug: string;
    photo: string;
    deleted_at: string | null;
    created_at: string;
    updated_at: string;
    catering_packages: TPackage[];
    catering_packages_count: number;
};