type TBenefit = {
    id: number,
    name: string;
    catering_tier_id: number;
    delete_at: null | string;
    create_at: string;
    update_at: string;
};

export type TTier = {
    id: number,
    name: string;
    price: number;
    quantity: number;
    duration: number;
    photo: string;
    tagline: string;
    benefits: TBenefit[];
};