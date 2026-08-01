import React from "react";
import { getAllCategories } from "../actions";
import { TCategory } from "../types";
import { TCity } from "@/components/Cities/types";
import { getAllCities } from "@/components/Cities/actions";
import FormFilterCategories from "@/components/Categories/ModalFilterCategories/form";

type Props = {
    categorySlug: string;
};

// async function ModalFilterCategories({ categorySlug }: Props) {
//     // const { data: categories }: { data: TCategory[] } = await getAllCategories();
//     // const { data: cities }: { data: TCity[] } = await getAllCities();
//     const categories = await getAllCategories();
//     const cities: TCity[] = await getAllCities();

//     return (
//         <FormFilterCategories
//             categories={categories}
//             cities={cities}
//             categorySlug={categorySlug}
//         />
//     );
// }

async function ModalFilterCategories({ categorySlug }: Props) {
    const { data: categories } = await getAllCategories();
    const cities = await getAllCities();

    return (
        <FormFilterCategories
            categories={categories}
            cities={cities}
            categorySlug={categorySlug}
        />
    );
}

export default ModalFilterCategories;