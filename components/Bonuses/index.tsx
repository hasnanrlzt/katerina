import Image from "next/image"
import { TBonus } from "./types"

export function ContentBonus({ data }: {data: TBonus}) {
    return (
        <div
            className="flex flex-col gap-y-3 h-full p-4 rounded-3xl relative border"
        >
            <figure className="w-full aspect-video rounded-2xl overflow-hidden relative">
                <Image
                    fill
                    src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${data.photo}`}
                    alt={String(data.name)}
                    className="object-cover object-center"
                    sizes="(max-width:768px)100vw"
                    priority
                />
            </figure>

            <span className="font-semibold text-center text-sm ">{data.name}</span>
            <a href="details.html" className="absolute inset-0"></a>
        </div>
    )
}
