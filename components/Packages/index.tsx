import Link from "next/link";
import Image from "next/image";
import { getPackages } from "./actions";
import { TPackage, TShow } from "./types";
import Slider from "../Slider";
import Notes from "@/assets/images/notes.svg";
import People from "@/assets/images/people.svg";

type Props = {
  show: TShow
};

export function ContentPopular(
  { data }: { data: TPackage[] }
) {
  if (data.length === 0) return "Data not found"

  return (
    <Slider
      spaceBetween={20}
      swiperClassName="!h-[180px]"
      swiperSlideClassName="!max-w-xs !px-2"
    >
      {
        data.map(item => (
          <div
            key={item.id}
            className="h-full rounded-3xl overflow-hidden relative border"
          >
            <figure className="w-full h-full absolute">
              <Image
                fill
                priority
                className="object-cover object-center"
                src="/images/most-love-1.png"
                alt={item.name}
                sizes="(max-width: 768px) 100vw, 300px"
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
                    Healthy
                  </span>
                </span>

                <span className="flex gap-x-1">
                  <span className="text-color2">
                    <People />
                  </span>
                  <span className="text-gray2">
                    125
                  </span>
                </span>
              </span>
            </div>

            <Link
              href={`/packages/${item.slug}`}
              className="absolute inset-0"
            />
          </div>
        ))
      }
    </Slider>
  )
}

export function ContentNewest(
  { data }: { data: TPackage[] }) {

}

export default async function Packages({ show }: Props) {
  const data: TPackage[] = await getPackages();

  if (show === "popular") {
    return <ContentPopular data={data} />
  }

  // if (show === "newest"){
  //   return <ContentNewest data={data}/>
  // }

  return (
    null
  );
}
