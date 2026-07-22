import Link from "next/link";
import Image from "next/image";
import { getTestimonials } from "./actions";
import { TTestimonial } from "./types";
import Slider from "../Slider";
import Star from "@/assets/images/star.svg";

export function ContentTestimonial(
  { data }: { data: TTestimonial }
) {

  return (
    <div
      className="h-full rounded-3xl overflow-hidden relative border p-3 flex flex-col gap-y-3"
    >
      <span className="flex text-yellow-400 gap-x-1">
        <Star /><Star />
        <Star />
        <Star />
        <Star />
      </span>

      <p className="italic text-sm font-semibold leading-6">
        “{data.message}”
      </p>

      <div className="flex gap-x-3 items-center">
        <figure
          className="w-9 flex-none aspect-square relative rounded-full overflow-hidden"
        >
          <Image
            fill
            className="w-full h-full object-cover object-center"
            src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${data.photo}`}
            alt="slide sale 1"
            sizes="(max-width: 768px) 100vw"
            loading="eager"
            priority
          />
        </figure>
        <span className="font-semibold">{data.name}</span>
      </div>
    </div>
  )
}

export function WrapperTestimonial({data}: {data: TTestimonial[]}){
  return <Slider
    spaceBetween={20}
    swiperClassName="!h-[156px]"
    swiperSlideClassName="!w-[280px] !px-2">
    {
      data.map(item => {
        return <ContentTestimonial key={item.id} data={item} />
      })
    }
  </Slider>

}

export default async function Testimonials() {
  const response = await getTestimonials();
  const data: TTestimonial[] = response?.data ?? [];

  if (data.length === 0) {
    return <>Data not found</>;
  }
  return <WrapperTestimonial data={data}/>

  return (
    null
  );
}
