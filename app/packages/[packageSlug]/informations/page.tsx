import Image from "next/image";
import { Metadata } from "next";
import { getPackageDetails } from "@/components/Packages/actions";
import { TPackageDetails } from "@/components/Packages/types";
import People from "@/assets/images/people.svg";
import Notes from "@/assets/images/notes.svg";
import ComposeHeaderTier from "./ComposeHeader";
import { ContentTier } from "@/components/Tiers";
import { OpenModal } from "@/components/Modal";
import ComposeHeader from "./ComposeHeader";
import Form from "./Form";

type Request = {
    params: Promise<{
        packageSlug: string;
    }>;
    searchParams: Promise<{
        tier?: string;
    }>;
};

export async function generateMetadata({
    params,
}: Request): Promise<Metadata> {
    const { packageSlug } = await params;

    const cateringPackage: { data: TPackageDetails | null } =
        await getPackageDetails(packageSlug);

    if (!cateringPackage.data) {
        return {
            title: "Package Not Found",
            description: "Package not found",
        };
    }

    return {
        title: `Information | ${cateringPackage.data.name}`,
        description: cateringPackage.data.about,
    };
}

async function PackageTiersPage({ params, searchParams }: Request) {
    const { packageSlug } = await params;
    const { tier } = await searchParams;

    if (!tier) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Tier Not Found
            </div>
        );
    }

    const cateringPackage: { data: TPackageDetails | null } =
        await getPackageDetails(packageSlug);

    if (!cateringPackage.data) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                Package Not Found
            </div>
        );
    }

    const currenTier = cateringPackage.data.tiers.find(
        item => String(item.id) === tier
    );

    const lowestTier =
        cateringPackage.data.tiers.length > 0
            ? cateringPackage.data.tiers.reduce((min, current) =>
                current.price < min.price ? current : min
            )
            : null;

    const highestTier =
        cateringPackage.data.tiers.length > 0
            ? cateringPackage.data.tiers.reduce((max, current) =>
                current.price > max.price ? current : max
            )
            : null;

    return (
        <>
            <ComposeHeader />

            <section className="relative px-4 -mt-20 z-10">
                <div className="flex flex-col gap-y-5 rounded-3xl bg-white p-4 shadow-[0px_12px_30px_0px_#07041517]">
                    <div className="flex gap-x-3 items-center">
                        <figure className="relative h-30 w-25 flex-none overflow-hidden rounded-2xl">
                            <Image
                                fill
                                src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${cateringPackage.data.thumbnail}`}
                                alt={cateringPackage.data.name}
                                className="object-cover"
                                sizes="(max-width:768px)100vw"
                                priority
                            />
                        </figure>
                        <div className="flex flex-col gap-y-3">
                            <span className="font-semibold">
                                {cateringPackage.data.name}
                            </span>
                            <span className="flex gap-x-1">
                                <Notes className="text-color2" />
                                <span className="text-gray2">
                                    {cateringPackage.data.category.name}
                                </span>
                            </span>
                            <span className="flex gap-x-1">
                                <People className="text-color2" />
                                <span className="text-gray2">
                                    {lowestTier?.quantity ?? 0} - {highestTier?.quantity ?? 0} orang
                                </span>
                            </span>
                        </div>
                    </div>
                    {
                        !!currenTier && (
                            <div className="flex flex-col gap-y-3">
                                <h2 className="font-semibold">
                                    Tier Package
                                </h2>
                                <div className="flex gap-x-3 items-center p-4 rounded-3xl border-2 border-dashed border-gray-400">
                                    <figure className="relative w-25 h-20 flex-none overflow-hidden rounded-2xl">
                                        <Image
                                            fill
                                            src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${currenTier.photo}`}
                                            alt={currenTier.name}
                                            className="object-cover"
                                            sizes="(max-width:768px)100vw"
                                            priority
                                        />
                                    </figure>
                                    <div className="flex flex-col gap-y-2">
                                        <h3 className="font-semibold text-lg">
                                            {currenTier.name}
                                        </h3>
                                        <OpenModal
                                            className="bg-gray1 px-3 font-semibold text-sm py-1 flex rounded-full w-fit"
                                            modal="tier"
                                            queries={{
                                                packageSlug,
                                                tierId: tier,
                                            }}
                                        >
                                            Details
                                        </OpenModal>
                                    </div>

                                </div>
                            </div>
                        )
                    }
                </div>
            </section>

            <Form data={cateringPackage.data} tierId={tier}/>
        </>
    );
}

export default PackageTiersPage;