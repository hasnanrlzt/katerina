import { TTier } from './types'
import People from "@/assets/images/people.svg";
import Clock from "@/assets/images/clock.svg";
import BadgeCheckmark from "@/assets/images/badge-checkmark.svg";
import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';
import { RouterBack } from '../Modal';

export function ContentTier({ packageSlug, data, ctaIsBack, cta }: {packageSlug: string, data: TTier, ctaIsBack?: boolean, cta?: ReactNode }) {
    return (
        <>
            <div className="flex flex-col gap-y-3 h-full p-4 rounded-3xl relative border border-gray-300 bg-white">
                <span className="flex gap-x-2 items-center">
                    <figure className="w-25 h-20 relative rounded-2xl overflow-hidden">
                        <Image
                            fill
                            src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${data.photo}`}
                            alt={data.name}
                            className="object-cover"
                            sizes="(max-width:768px)100vw"
                            priority
                        />
                    </figure>
                    <span className="flex flex-col">
                        <h2 className="font-semibold text-lg">{data.name}</h2>
                        <span className="text-gray2 text-sm">{data.tagline}</span>
                    </span>
                </span>

                <hr className='border border-gray-300'/>

                <ul className="flex flex-col gap-y-4">
                    {
                        data.benefits.map(benefit => {
                            return (
                                <li className="flex gap-x-2" key={benefit.id}>
                                    <span className="text-color3">
                                        <BadgeCheckmark />
                                    </span>
                                    <span className="font-semibold">{benefit.name}</span>
                                </li>
                            )
                        })
                    }
                </ul>

                <hr className='border border-gray-200'/>

                <span className="flex flex-col gap-y-2">
                    <span className="font-semibold text-xl">Rp {data.price.thousands()}</span>
                    <span className="flex gap-x-3">
                        <span className="flex gap-x-1">
                            <span className="text-color2">
                                <Clock/>
                            </span>
                            <span className="text-gray2">
                                 {`${data?.duration || 0} day${(data?.duration || 0) > 1 ? "s" : ""}`}
                            </span>
                        </span>

                        <span className="flex gap-x-1">
                            <span className="text-color2">
                                <People />
                            </span>
                            <span className="text-gray2">{data.quantity.thousands()} orang</span>
                        </span>
                    </span>
                </span>

                <hr className='border border-gray-200'/>
                {
                    !!ctaIsBack && <RouterBack className="flex py-3 border border-gray1 rounded-full font-semibold justify-center hover:bg-color1 hover:text-white hover:border-transparent"
                    >Close</RouterBack>
                }
                {
                    !ctaIsBack && cta
                }
                

            </div>
        </>
    )
}
