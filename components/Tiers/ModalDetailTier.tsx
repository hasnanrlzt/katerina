import React, { ReactNode } from 'react'
import { TPackageDetails } from '../Packages/types';
import { getPackageDetails } from '../Packages/actions';
import { ContentTier } from '.';

type Props = {
    packageSlug: string,
    tierId: string,
}

async function ModalDetailTier({packageSlug, tierId,}: Props) {
    const cateringPackage: { data: TPackageDetails | null } =
        await getPackageDetails(packageSlug);

    const currenTier = cateringPackage.data?.tiers.find(
        tier => String(tier.id) === tierId
    );

    if(!currenTier) return "Tier Not Found";

    return (
        <div className="bg-white rounded-3xl p-4">
            <ContentTier 
                data={currenTier} 
                packageSlug={packageSlug}
                ctaIsBack
            />
        </div>
    );
}

export default ModalDetailTier