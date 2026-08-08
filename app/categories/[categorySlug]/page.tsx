import { TCategory } from "@/components/Categories/types";
import { getCategoryDetails } from "@/components/Categories/actions";
import ComposeHeader from "./ComposeHeader";
import Image from "next/image";
import People from "@/assets/images/people.svg";
import "@/libs/thousands"
import { ContentPopular, ContentNewest } from "@/components/Packages";
import { OpenModal } from "@/components/Modal";
import { getFilteredPackagesByCityAndCategory } from "@/components/Packages/actions";
import { TPackage } from "@/components/Packages/types";
import { Metadata, ResolvingMetadata } from "next";

type Request = {
  params: Promise<{
    categorySlug: string;
  }>;
  searchParams: Promise<{
    citySlug?: string;
  }>;
};

// export async function generateMetadata({ params }: Request, parent: ResolvingMetadata): Promise<Metadata> {
//   const Categories: { data: TCategory } = await getCategoryDetails(
//     (await params).categorySlug
//   );
//   return {
//     title: `Category ${Categories.data.name}`
//   }
// }

export async function generateMetadata(
    { params }: Request,
    parent: ResolvingMetadata
): Promise<Metadata> {
  console.log(params)
    const { categorySlug } = await params;
    

    const Categories = await getCategoryDetails(categorySlug);
    
    return {
        title: Categories.data
            ? `Category ${Categories.data.name}`
            : "Category",
    };
}

async function PageCategoryDetails({
  params,
  searchParams,
}: Request) {
  const { categorySlug } = await params;
  const { citySlug } = await searchParams;
  const { data } = await getCategoryDetails(categorySlug);

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Category not found
      </div>
    );
  }

  let cateringPackages: TPackage[] = data.catering_packages ?? [];

  if (citySlug) {
    const filtered = await getFilteredPackagesByCityAndCategory(
      citySlug,
      categorySlug
    );
    cateringPackages = filtered;
  }


  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Category not found
      </div>
    );
  }
  console.log("CATEGORY:", data);
  return (
    <>
      <ComposeHeader />

      <section className="relative px-4 -mt-20 z-10">
        <div
          className="flex gap-y-5 flex-col bg-white shadow-[0px_12px_30px_0px_#07041517] p-3 rounded-3xl"
        >
          <div className="flex gap-x-3 items-center">
            <figure className="relative w-25 h-30 rounded-2xl overflow-hidden">
              <Image
                fill
                src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${data.photo}`}
                alt={data.name}
                className="object-cover object-center"
                sizes="(max-width:768px)100vw"
              />
            </figure>
            <span className="flex flex-col gap-y-3">
              <span className="font-semibold">{data.name}</span>

              <span className="flex gap-x-1">
                <span className="text-color2">
                  <People />
                </span>
                <span className="text-gray2">
                  {data.catering_packages_count.thousands()}
                  {" "}
                  {`package${data.catering_packages_count > 1 ? "s" : ""}`}
                </span>
              </span>
            </span>
          </div>
        </div>
      </section>

      <section className="relative">
        <h2 className="font-semibold mb-4 px-4">Most People Love It</h2>
        {/* <ContentPopular
          data={data.catering_packages.filter(
            (item: any) => item.is_popular == 1
          )}
        /> */}
        <ContentNewest
          data={cateringPackages}
        />
      </section>

      <section className="relative">
        <h2 className="font-semibold mb-4 px-4">Fresh From Kitchen</h2>
        {/* <ContentNewest data={data.catering_packages} /> */}
        <ContentNewest
          data={cateringPackages}
        />
      </section>

      <div className="sticky bottom-4 mt-36 px-4 z-50 flex justify-center">
        {/* <OpenModal queries={{ categorySlug: (await params).categorySlug }} modal="filter-category"
          modalPosition="bottom" className="bg-white border border-gray1 shadow-[0px_12px_30px_0px_#07041517] px-3 py-2 font-semibold text-sm rounded-full">
          See Filters
        </OpenModal> */}
        <OpenModal
          queries={{ categorySlug }}
          modal="filter-category"
          modalPosition="bottom"
          className="bg-white border border-gray1 shadow-[0px_12px_30px_0px_#07041517] px-3 py-2 font-semibold text-sm rounded-full"
        >
          See Filters
        </OpenModal>
      </div>
    </>
  )
}

export default PageCategoryDetails;
