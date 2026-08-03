import Link from "next/link";
import Image from "next/image";
import { getPackages } from "./actions";
import { TPackage, TShow } from "./types";
import Slider from "../Slider";
import Notes from "@/assets/images/notes.svg";
import People from "@/assets/images/people.svg";
import PinPoint from "@/assets/images/pin-point.svg";

type Props = {
  show: TShow
};

export function ContentPopular(
  { data }: { data: TPackage[] }
) {
  if (data.length === 0) return "Data not found";

  return (
    <Slider
      spaceBetween={20}
      swiperClassName="!h-[260px] !px-4"
      swiperSlideClassName="!w-[240px] !px-2"
    >
      {
        data.map((item) => {
          const lowestTier = item.tiers.length > 0
            ? item.tiers.reduce((min, current) =>
                current.price < min.price ? current : min
              )
            : null;

          return (
            <div
              key={item.id}
              className="h-full rounded-3xl overflow-hidden relative border"
            >
              <figure className="w-full h-full absolute">
                <Image
                  fill
                  src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${item.thumbnail}`}
                  alt={item.name}
                  className="object-cover object-center"
                  sizes="64px"
                />
              </figure>

              <div className="absolute left-2 bottom-2 right-2 flex flex-col bg-white rounded-2xl p-3">
                <span className="font-semibold">
                  {item.name}
                </span>

                <span className="flex gap-x-3">
                  <span className="flex gap-x-1">
                    <span className="text-color2">
                      <Notes />
                    </span>
                    <span className="text-gray2">
                      {item.category.name}
                    </span>
                  </span>

                  <span className="flex gap-x-1">
                    <span className="text-color2">
                      <People />
                    </span>
                    <span className="text-gray2">
                      {lowestTier?.quantity || 0}
                    </span>
                  </span>
                </span>

                {lowestTier && (
                  <span className="text-sm font-semibold">
                    Rp {lowestTier.price}
                  </span>
                )}
              </div>
              <Link
                href={`/packages/${item.slug}`}
                className="absolute inset-0"
              />
            </div>
          );
        })
      }
    </Slider>
  );
}

export function ContentNewest(
  { data, withTierDetailsQuantity }: { data: TPackage[], withTierDetailsQuantity?: boolean }) {
  return <div className="flex flex-col gap-y-4 px-4">
    {
      data.map(item => {

        const lowestTier = item.tiers.length > 0 ?
          item.tiers.reduce((min, current) => current.price < min.price ? current : min)
          : null

        const highestTier = item.tiers.length > 0 ?
          item.tiers.reduce((max, current) => current.price < max.price ? current : max)
          : null

        return (
          <div
            key={item.id}
            className="flex gap-x-3 relative"
          >
            <figure
              className="w-30 h-40 flex-none rounded-2xl overflow-hidden relative"
            >
              <Image
                fill
                src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${item.thumbnail}`}
                alt={item.name}
                className="object-cover object-center"
                sizes="64px"
              />
            </figure>
            <span className="flex flex-col gap-y-3 pt-4">
              <span className="font-semibold">{item.name}</span>
              <span className="flex gap-x-1">
                <span className="text-color2">
                  <Notes />
                </span>
                <span className="text-gray2">{item.category.name}</span>
              </span>

              <span className="flex gap-x-1">
                <span className="text-color2">
                  <People />
                </span>
                <span className="text-gray2">
                  {
                    lowestTier?.quantity || 0
                  }
                  {
                    !!withTierDetailsQuantity && ` - ${highestTier?.quantity || 0} person`
                  }
                </span>
              </span>

              <span className="flex gap-x-1">
                <span className="text-color2">
                  <PinPoint />
                </span>
                <span className="text-gray2">{item.city.name}</span>
              </span>
            </span>
            <Link
              href={`/packages/${item.slug}`}
              className="absolute inset-0"
            />
          </div>
        )
      })
    }
  </div>
}

export default async function Packages({ show }: Props) {
  const data: TPackage[] = await getPackages();

  if (show === "popular") {
    return <ContentPopular data={data.filter((item) => item.is_popular === 1)} />
  }

  if (show === "newest") {
    return <ContentNewest data={data} />
  }

  return (
    null
  );
}
