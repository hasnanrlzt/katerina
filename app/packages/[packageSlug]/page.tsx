import { getPackageDetails } from '@/components/Packages/actions';
import { Metadata } from 'next';
import ComposeHeader from './ComposeHeader';
import Slider from '@/components/Slider';
import { TPackageDetails } from '@/components/Packages/types';
import Image from 'next/image';
import Notes from "@/assets/images/notes.svg";
import People from "@/assets/images/people.svg";
import Star2 from "@/assets/images/star2.svg";
import PinPoint from "@/assets/images/pin-point.svg";
import Truck from "@/assets/images/truck.svg";
import BadgeCheckmark from "@/assets/images/badge-checkmark.svg";
import { ContentBonus } from '@/components/Bonuses';
import { ContentTestimonial } from '@/components/Testimonials';
import Link from 'next/link';

type Request = {
  params: Promise<{
    packageSlug: string;
  }>;
};

export async function generateMetadata(
  { params }: Request
): Promise<Metadata> {
  const { packageSlug } = await params;
  const cateringPackage: { data: TPackageDetails | null } =
    await getPackageDetails(packageSlug);

  if (!cateringPackage.data) {
    return {
      title: "Package Not Found",
      description: "Package not found"
    };
  }

  const currentTier = cateringPackage.data.tiers.length > 0 ?
    cateringPackage.data.tiers.reduce((min, current) => current.price < min.price ? current : min)
    : null

  return {
    title: `Category ${cateringPackage.data.name}`,
    description: cateringPackage.data.about
  };
}

async function PackageDetailPage({ params }: Request) {
  const { packageSlug } = await params;

  const cateringPackage: { data: TPackageDetails | null } =
    await getPackageDetails(packageSlug);

  if (!cateringPackage.data) {
    return (
      <div>
        Package Not Found
      </div>
    );
  }

  const currentTier = cateringPackage.data.tiers?.length
    ? cateringPackage.data.tiers.reduce((min, current) =>
      current.price < min.price ? current : min
    )
    : null;

  return (
    <>
      <ComposeHeader />
      <section className="relative">
        <Slider
          spaceBetween={20}
          hasPagination
          swiperClassName="!h-[400px]"
          swiperSlideClassName="!w-full"
        >
          {
            cateringPackage.data.photos.map(item => (
              <figure
                key={item.id}
                className="w-full h-full absolute"
              >
                <Image
                  fill
                  src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${item.photo}`}
                  alt={String(item.id)}
                  className="object-cover object-center"
                  sizes="(max-width:768px)100vw"
                  priority
                />
              </figure>
            ))
          }
        </Slider>

        <div
          className="flex left-0 right-0 gap-x-4 mx-4 bg-white shadow-[0px_12px_30px_0px_#07041517] p-4 -translate-y-1/2 rounded-3xl justify-between absolute top-full z-20"
        >
          <span className="flex flex-col gap-y-3">
            <h1 className="text-xl font-bold">
              {cateringPackage.data.name}
            </h1>
            <span className="flex gap-x-3">
              <span className="flex gap-x-1">
                <span className="text-color2">
                  <Notes />
                </span>
                <span className="text-gray2">
                  {cateringPackage.data.category.name}
                </span>
              </span>
              <span className="flex gap-x-1">
                <span className="text-color2">
                  <People />
                </span>
                <span className="text-gray2">
                  {currentTier?.quantity || 0}
                </span>
              </span>
            </span>
          </span>

          <span
            className="bg-color1 flex flex-col items-center justify-center px-2 gap-y-2 rounded-2xl text-white"
          >
            <Star2 />
            <span>4.5/5</span>
          </span>
        </div>
      </section>

      <section className="relative z-10 mt-16">
        <h2 className="font-semibold px-4 mb-3">About Package</h2>
        <p className="px-4">{cateringPackage.data.about}</p>
      </section>

      <section className='relative z-10'>
        <h2 className='font-semibold px-4 mb-3'>All Bonuses for You</h2>
        <Slider
          spaceBetween={20}
          swiperClassName="!h-[153px] !px-4"
          swiperSlideClassName="!w-[190px]"
        >
          {
            cateringPackage.data.bonuses.map((bonus) => {
              return <ContentBonus data={bonus} key={bonus.id} />
            })
          }
        </Slider>
      </section>

      <section className="relative z-10">
        <h2 className="font-semibold px-4 mb-3">Catering Details</h2>
        <div className="grid grid-cols-2 gap-3 px-4">
          <span className="flex gap-x-3">
            <span
              className="w-13 aspect-square rounded-full bg-color2 text-white items-center justify-center flex"
            >
              <PinPoint />
            </span>
            <span className="flex flex-col">
              <span className="text-gray2">City</span>
              <span className="font-semibold">{cateringPackage.data.city.name}</span>
            </span>
          </span>

          <span className="flex gap-x-3">
            <span
              className="w-13 aspect-square rounded-full bg-color2 text-white items-center justify-center flex"
            >
              <People />
            </span>
            <span className="flex flex-col">
              <span className="text-gray2">Portion</span>
              <span className="font-semibold">{currentTier?.quantity || 0} People</span>
            </span>
          </span>

          <span className="flex gap-x-3">
            <span
              className="w-13 aspect-square rounded-full bg-color2 text-white items-center justify-center flex"
            >
              <Notes />
            </span>
            <span className="flex flex-col">
              <span className="text-gray2">Category</span>
              <span className="font-semibold">{cateringPackage.data.category.name}</span>
            </span>
          </span>

          <span className="flex gap-x-3">
            <span
              className="w-13 aspect-square rounded-full bg-color2 text-white items-center justify-center flex"
            >
              <Truck />
            </span>
            <span className="flex flex-col">
              <span className="text-gray2">Delivery</span>
              <span className="font-semibold">Free 100%</span>
            </span>
          </span>
        </div>
      </section>

      <section className="relative">
        <h2 className="font-semibold mb-3 px-4">Most People Love It</h2>
        <Slider
          spaceBetween={20}
          swiperClassName="!h-[156px] !px-4"
          swiperSlideClassName="!w-[280px]"
        >
          {
            cateringPackage.data.testimonials.map((testimonials) => {
              console.log(cateringPackage.data);
              return (
                <ContentTestimonial data={testimonials} key={testimonials.id} />
              )
            })
          }
        </Slider>
      </section>

      <section className="relative">
        <h2 className="font-semibold mb-3 px-4">Kitchen</h2>
        <span className="flex justify-between items-center gap-x-3 px-4">
          <figure className="w-14 aspect-square rounded-full overflow-hidden relative">
            <Image
              fill
              className="w-full h-full object-cover object-center"
              src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${cateringPackage.data.kitchen.photo}`}
              alt={cateringPackage.data.kitchen.name}
              sizes="(max-width:768px)100vw"
              priority
            />
          </figure>
          <span className="flex flex-col">
            <span className="flex gap-x-2">
              <h3 className="font-semibold">{cateringPackage.data.kitchen.name}</h3>
              <span className="text-color3">
                <BadgeCheckmark />
              </span>
            </span>
            <span className="text-sm text-gray2">Sejak tahun {cateringPackage.data.kitchen.year}</span>
          </span>
          <span className="mx-auto"></span>

        </span>
      </section>

      <div className="sticky bottom-4 px-4 z-50 mt-8">
        <div
          className="rounded-full flex justify-between gap-x-3 bg-white shadow-[0px_12px_30px_0px_#07041517] p-3 pl-6"
        >
          <span className="flex flex-col">
            <span className="font-semibold text-xl">
              Rp {(currentTier?.price || 0).toLocaleString("id-ID")}
            </span>

            <span className="text-gray2 text-sm">
              {`${currentTier?.duration || 0} day${(currentTier?.duration || 0) > 1 ? "s" : ""}`},
              {" "}
              {currentTier?.quantity || 0} people
            </span>
          </span>

          {
            currentTier ? (
              <Link
                href={`/packages/${packageSlug}/tiers`}
                className="bg-color1 rounded-full flex items-center justify-center text-white px-5"
              >
                Booking Now
              </Link>
            ) : (
              <span
                className="bg-gray-1 rounded-full flex items-center justify-center text-gray-200 px-5 cursor-not-allowed"
              >
                Booking Now
              </span>
            )
          }
        </div>
      </div>
    </>
  );
}

export default PackageDetailPage