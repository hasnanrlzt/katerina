import { getPackageDetails } from '@/components/Packages/actions';
import { TPackage } from '@/components/Packages/types';
import { Metadata, ResolvingMetadata } from 'next';
import ComposeHeader from './ComposeHeader';

type Request = {
  params: Promise<{
    packageSlug: string;
  }>;
};

export async function generateMetadata(
    { params }: Request
): Promise<Metadata> {
    const { packageSlug } = await params;
    const cateringPackage = await getPackageDetails(packageSlug);
    if (!cateringPackage.data) {
        return {
            title: "Package Not Found",
            description: "Package not found"
        };
    }
    return {
        title: `Category ${cateringPackage.data.name}`,
        description: cateringPackage.data.about
    };
}

async function PackageDetailPage({ params }: Request) {
  const { packageSlug } = await params;
  const cateringPackage = await getPackageDetails(packageSlug);

  if (!cateringPackage.data) {
    return (
      <div>
        Package Not Found
      </div>
    );
  }
  return (
    <>
      <ComposeHeader />
    </>
  );
}

export default PackageDetailPage