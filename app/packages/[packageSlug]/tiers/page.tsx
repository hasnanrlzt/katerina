import Image from "next/image";
import { Metadata } from "next";
import { getPackageDetails } from "@/components/Packages/actions";
import { TPackageDetails } from "@/components/Packages/types";
import People from "@/assets/images/people.svg";
import Notes from "@/assets/images/notes.svg";
import ComposeHeaderTier from "./ComposeHeader";
import { ContentTier } from "@/components/Tiers";
import Link from "next/link";

type Request = {
    params: Promise<{
        packageSlug: string;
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
        title: `Select Tier | ${cateringPackage.data.name}`,
        description: cateringPackage.data.about,
    };
}

async function PackageTiersPage({ params }: Request) {
    const { packageSlug } = await params;

    const cateringPackage: { data: TPackageDetails | null } =
        await getPackageDetails(packageSlug);

    if (!cateringPackage.data) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                Package Not Found
            </div>
        );
    }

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
            <ComposeHeaderTier />

            <section className="relative px-4 -mt-20 z-10">
                <div className="flex gap-x-3 rounded-3xl bg-white p-3 shadow-[0px_12px_30px_0px_#07041517] items-center">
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
            </section>

            <section className="relative z-10 pb-10">
                <h2 className="font-semibold px-4 mb-3">Choose Your Package</h2>
                <div className="flex flex-col gap-y-4 px-4">
                    {
                        cateringPackage.data.tiers.map(tier => {
                            return (
                                <ContentTier
                                    data={tier}
                                    key={tier.id}
                                    packageSlug={packageSlug}
                                    cta={
                                        <Link
                href={`/packages/${packageSlug}/informations?tier=${tier.id}`}
                className="flex py-3 border border-gray1 rounded-full font-semibold justify-center hover:bg-color1 hover:text-white hover:border-transparent"
                > Choose Package </Link>
                                    }
                                />
                            )
                        })
                    }
                </div>
            </section>
        </>
    );
}

export default PackageTiersPage;