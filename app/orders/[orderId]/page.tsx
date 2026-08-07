import ComposeHeader from './ComposeHeader'
import Image from 'next/image'
import { OpenModal } from '@/components/Modal'
import People from "@/assets/images/people.svg";
import Notes from "@/assets/images/notes.svg";
import Receipt from "@/assets/images/receipt.svg";
import { checkBookingByTrxId } from '@/components/Packages/actions';
import { notFound } from "next/navigation";
import CircleArrowDown from "@/assets/images/arrow-down.svg";
import Calendar from "@/assets/images/calendar.svg";
import Package from "@/assets/images/package.svg";
import Clock from "@/assets/images/clock.svg";
import Email from "@/assets/images/email.svg";
import Phone from "@/assets/images/phone.svg";
import Truck from "@/assets/images/truck.svg";
import Tax from "@/assets/images/tax.svg";
import PinPoint from "@/assets/images/pin-point.svg";
import HomeTown from "@/assets/images/home-town.svg";
import Map from "@/assets/images/map.svg";
import BCABank from "@/assets/images/bca.svg";
import MandiriBank from "@/assets/images/mandiri.svg";
import BadgeCheckmark from "@/assets/images/badge-checkmark.svg";
import "@/libs/thousands";
import { format } from 'date-fns';

type Request = {
    params: Promise<{
        orderId: string;
    }>;
    searchParams: Promise<{
        phone?: string;
        [key: string]: string | undefined;
    }>;
};

async function OrdersFoundPage({ searchParams, params, }: Request) {
    const { orderId } = await params;
    const { phone } = await searchParams;
    if (!phone) {
        notFound();
    }

    const bookingDetails = await checkBookingByTrxId(orderId, phone);
    if (!bookingDetails.data) {
        notFound();
    }
    console.log("isPaid:", bookingDetails.data.isPaid, typeof bookingDetails.data.isPaid);

    return (
        <>
            <ComposeHeader />
            <section className="relative px-4 -mt-20 z-10">
                <div className="flex flex-col gap-y-5 rounded-3xl bg-white p-4 shadow-[0px_12px_30px_0px_#07041517]">
                    {
                        bookingDetails.data.isPaid !== true && (
                            <span className="bg-color5 flex gap-x-3 p-3 rounded-2xl items-center">
                                <span className="">
                                    <Receipt />
                                </span>
                                <span className="flex flex-col">
                                    <span className="text-sm">Status Pembayaran</span>
                                    <span className="font-semibold">Terpending</span>
                                </span>
                            </span>
                        )}
                    {
                        bookingDetails.data.isPaid == true && (
                            <span className="bg-color3 text-white flex gap-x-3 p-3 rounded-2xl items-center">
                                <span className="">
                                    <Receipt />
                                </span>
                                <span className="flex flex-col">
                                    <span className="text-sm">Status Pembayaran</span>
                                    <span className="font-semibold">Sukses Terbayar & Siap Antar</span>
                                </span>
                            </span>
                        )}

                    <div className="flex gap-x-3 items-center">
                        <figure className="relative h-30 w-25 flex-none overflow-hidden rounded-2xl">
                            <Image
                                fill
                                src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${bookingDetails.data.cateringPackage.thumbnail}`}
                                alt={bookingDetails.data.cateringPackage.category?.name ?? "-"}
                                className="object-cover"
                                sizes="(max-width:768px)100vw"
                                priority
                            />
                        </figure>
                        <div className="flex flex-col gap-y-3">
                            <span className="font-semibold">
                                {bookingDetails.data.name}
                            </span>
                            <span className="flex gap-x-1">
                                <Notes className="text-color2" />
                                <span className="text-gray2">
                                    {bookingDetails.data.cateringPackage.category?.name ?? "-"}
                                </span>
                            </span>
                            <span className="flex gap-x-1">
                                <People className="text-color2" />
                                <span className="text-gray2">
                                    {bookingDetails.data.cateringTier?.quantity ?? 0} orang
                                </span>
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-y-3">
                        <h2 className="font-semibold">
                            Tier Package
                        </h2>
                        <div className="flex gap-x-3 items-center p-4 rounded-3xl border-2 border-dashed border-gray-400">
                            <figure className="relative w-25 h-20 flex-none overflow-hidden rounded-2xl">
                                <Image
                                    fill
                                    src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${bookingDetails.data.cateringTier.photo}`}
                                    alt={bookingDetails.data.cateringTier.name}
                                    className="object-cover"
                                    sizes="(max-width:768px)100vw"
                                    priority
                                />
                            </figure>
                            <div className="flex flex-col gap-y-2">
                                <h3 className="font-semibold text-lg">
                                    {bookingDetails.data.cateringTier.name}
                                </h3>
                                <OpenModal
                                    className="bg-gray1 px-3 font-semibold text-sm py-1 flex rounded-full w-fit"
                                    modal="tier"
                                    queries={{
                                        packageSlug: bookingDetails.data.cateringPackage.slug,
                                        tierId: String(bookingDetails.data.cateringTier.id),
                                    }}
                                >
                                    Details
                                </OpenModal>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            <div className="flex flex-col gap-y-7 px-4">
                <div className="flex flex-col bg-white border border-gray1 rounded-2xl p-4">
                    <input
                        type="checkbox"
                        name="accordion"
                        id="customer-information"
                        className="peer hidden"
                    />
                    <label
                        htmlFor="customer-information"
                        className="flex justify-between items-center cursor-pointer [--state-rotate:0deg] peer-checked:[--state-rotate:180deg]">
                        <h6 className="text-xl font-bold">Customer Information</h6>
                        <span className="text-color2 flex items-center justify-center bg-white border rounded-full p-2 transition-transform duration-300 rotate-0 peer-checked:rotate-180">
                            <CircleArrowDown />
                        </span>
                    </label>
                    <div className="flex flex-col gap-y-5 max-h-0 overflow-hidden transition-all duration-300 h-full peer-checked:mt-5 peer-checked:max-h-screen">
                        <div className="flex relative">
                            <span className="absolute left-0 bottom-2 top-3 aspect-square flex items-center justify-center text-color2">
                                <People />
                            </span>
                            <input
                                readOnly
                                type="text"
                                className="pl-12 w-full pt-4 pr-4 border border-light3 h-17.25 focus:outline-none focus:border-color2 rounded-2xl peer placeholder:opacity-0 placeholder-shown:pt-0 font-semibold"
                                name="name"
                                id="name"
                                placeholder="Full Name"
                                defaultValue={bookingDetails.data.name ?? ""}
                            />
                            <label
                                htmlFor="name"
                                className="absolute pointer-events-none text-gray2 inset-0 flex items-center ml-12 peer-placeholder-shown:mb-0 mb-8 peer-placeholder-shown:text-base text-sm transition-all duration-300"
                            >Full Name</label>
                        </div>

                        <div className="flex relative">
                            <span className="absolute left-0 bottom-2 top-3 aspect-square flex items-center justify-center text-color2">
                                <Email />
                            </span>
                            <input
                                readOnly
                                type="email"
                                className="pl-12 w-full pt-4 pr-4 border border-light3 h-17.25 focus:outline-none focus:border-color2 rounded-2xl peer placeholder:opacity-0 placeholder-shown:pt-0 font-semibold"
                                name="email"
                                id="email"
                                placeholder="Email"
                                defaultValue={bookingDetails.data?.email ?? ""}
                            />
                            <label htmlFor="email" className="absolute pointer-events-none text-gray2 inset-0 flex items-center ml-12 peer-placeholder-shown:mb-0 mb-8 peer-placeholder-shown:text-base text-sm transition-all duration-300"
                            >Email</label>
                        </div>

                        <div className="flex relative">
                            <span className="absolute left-0 bottom-2 top-3 aspect-square flex items-center justify-center text-color2">
                                <Phone />
                            </span>
                            <input
                                readOnly
                                type="tel"
                                className="pl-12 w-full pt-4 pr-4 border border-light3 h-17.25 focus:outline-none focus:border-color2 rounded-2xl peer placeholder:opacity-0 placeholder-shown:pt-0 font-semibold"
                                name="phone"
                                id="phone"
                                placeholder="Phone"
                                defaultValue={bookingDetails.data?.phone ?? ""}
                            />
                            <label
                                htmlFor="phone"
                                className="absolute pointer-events-none text-gray2 inset-0 flex items-center ml-12 peer-placeholder-shown:mb-0 mb-8 peer-placeholder-shown:text-base text-sm transition-all duration-300"
                            >Phone</label>
                        </div>

                        <div className="flex relative">
                            <span className="absolute left-0 bottom-2 top-3 aspect-square flex items-center justify-center text-color2">
                                <Calendar />
                            </span>
                            <input
                                readOnly
                                defaultValue={bookingDetails.data?.started_at ?? ""}
                                type="date"
                                className="pl-12 w-full pt-4 pr-4 border border-light3 h-17.25 focus:outline-none focus:border-color2 rounded-2xl peer placeholder:opacity-0 placeholder-shown:pt-0 font-semibold appearance-none"
                                name="started_at"
                                id="started_at"
                                placeholder="Start At"
                            />
                            <label
                                htmlFor="started_at"
                                className="absolute pointer-events-none text-gray2 inset-0 flex items-center ml-12 peer-placeholder-shown:mb-0 mb-8 peer-placeholder-shown:text-base text-sm transition-all duration-300"
                            >Start At</label>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col bg-white border border-gray1 rounded-2xl p-4">
                    <input
                        type="checkbox"
                        name="accordion"
                        id="shipping-address"
                        className="peer hidden"
                    />
                    <label
                        htmlFor="shipping-address"
                        className="flex justify-between items-center cursor-pointer [--state-rotate:0deg] peer-checked:[--state-rotate:180deg]">
                        <h6 className="text-xl font-bold">Shipping Address</h6>
                        <span className="text-color2 flex items-center justify-center bg-white border rounded-full p-2 transition-transform duration-300 rotate-0 peer-checked:rotate-180">
                            <CircleArrowDown />
                        </span>
                    </label>
                    <div className="flex flex-col gap-y-5 max-h-0 overflow-hidden transition-all duration-300 peer-checked:mt-5 peer-checked:max-h-screen">
                        <div className="flex relative mb-2">
                            <span className="absolute left-0 bottom-2 top-2 aspect-square flex items-center justify-center text-color2">
                                <Calendar />
                            </span>
                            <div className="pl-12 flex flex-col w-full justify-center pr-4 h-17.25 rounded-2xl bg-gray3">
                                <span className="text-sm text-gray2">Started At</span>
                                {bookingDetails.data?.started_at
                                    ? format(bookingDetails.data.started_at, "dd LLLL yyyy")
                                    : "-"}
                            </div>
                        </div>

                        <div className="flex relative mb-2">
                            <span className="absolute left-0 bottom-2 top-2 aspect-square flex items-center justify-center text-color2">
                                <Clock />
                            </span>
                            <div className="pl-12 flex flex-col w-full justify-center pr-4 h-17.25 rounded-2xl bg-gray3">
                                <span className="text-sm text-gray2">Time</span>
                                <span className="font-semibold">Lunch Time</span>
                            </div>
                        </div>

                        <div className="flex relative mb-2">
                            <span className="absolute left-0 bottom-2 top-2 aspect-square flex items-center justify-center text-color2">
                                <PinPoint />
                            </span>
                            <div className="pl-12 flex flex-col w-full justify-center pr-4 h-17.25 rounded-2xl bg-gray3">
                                <span className="text-sm text-gray2">City</span>
                                <span className="font-semibold">{bookingDetails.data.city}</span>
                            </div>
                        </div>

                        <div className="flex relative mb-2">
                            <span className="absolute left-4 top-5 aspect-square flex items-center justify-center text-color2">
                                <HomeTown />
                            </span>
                            <textarea
                                readOnly
                                className="pl-12 w-full pt-7 pr-4 border border-gray-400 focus:outline-none focus:border-color2 rounded-2xl peer placeholder:opacity-0 placeholder-shown:pt-6 font-semibold"
                                name="address"
                                id="address"
                                rows={3}
                                placeholder="Address"
                                defaultValue={bookingDetails.data?.address ?? ""}
                            ></textarea>
                            <label
                                htmlFor="address"
                                className="absolute pointer-events-none text-gray2 flex items-center ml-12 peer-placeholder-shown:top-5 top-3 peer-placeholder-shown:text-base text-sm transition-all duration-300"
                            >Address</label>
                        </div>

                        <div className="flex relative mb-2">
                            <span className="absolute left-0 bottom-2 top-3 aspect-square flex items-center justify-center text-color2">
                                <Map />
                            </span>
                            <input
                                readOnly
                                type="text"
                                className="pl-12 w-full pt-4 pr-4 border border-gray-400 h-17.25 focus:outline-none focus:border-color2 rounded-2xl peer placeholder:opacity-0 placeholder-shown:pt-0 font-semibold"
                                name="post_code"
                                id="post_code"
                                placeholder="Post code"
                                defaultValue={bookingDetails.data?.post_code ?? ""}
                            />
                            <label
                                htmlFor="post_code"
                                className="absolute pointer-events-none text-gray2 inset-0 flex items-center ml-12 peer-placeholder-shown:mb-0 mb-8 peer-placeholder-shown:text-base text-sm transition-all duration-300"
                            >Post code</label>
                        </div>

                        <div className="flex relative mb-2">
                            <span className="absolute left-4 top-5 aspect-square flex items-center justify-center text-color2">
                                <Notes />
                            </span>
                            <textarea
                                readOnly
                                className="pl-12 w-full pt-7 pr-4 border border-gray-400 focus:outline-none focus:border-color2 rounded-2xl peer placeholder:opacity-0 placeholder-shown:pt-6 font-semibold"
                                name="notes"
                                id="notes"
                                rows={3}
                                placeholder="Notes"
                                defaultValue={bookingDetails.data?.notes ?? ""}
                            ></textarea>
                            <label
                                htmlFor="notes"
                                className="absolute pointer-events-none text-gray2 flex items-center ml-12 peer-placeholder-shown:top-5 top-3 peer-placeholder-shown:text-base text-sm transition-all duration-300"
                            >Notes</label>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col bg-white border border-gray1 rounded-2xl p-4">
                    <input
                        type="checkbox"
                        name="accordion"
                        id="payment-details"
                        className="peer hidden"
                    />
                    <label
                        htmlFor="payment-details"
                        className="flex justify-between items-center cursor-pointer [--state-rotate:0deg] peer-checked:[--state-rotate:180deg]"
                    >
                        <h6 className="text-xl font-bold">Payment Details</h6>
                        <span className="text-color2 flex items-center justify-center transition-all duration-300 rotate:var(--state-rotate) bg-white border rounded-full p-2">
                            <CircleArrowDown />
                        </span>
                    </label>
                    <div className="flex flex-col gap-y-5 max-h-0 overflow-hidden transition-all duration-300 h-full peer-checked:mt-5 peer-checked:max-h-screen">
                        <div className="flex relative">
                            <span className="absolute left-0 bottom-2 top-2 aspect-square flex items-center justify-center text-color2">
                                <Package />
                            </span>
                            <div className="pl-12 flex flex-col w-full justify-center pr-4 h-17.25 rounded-2xl bg-gray3">
                                <span className="text-sm text-gray2">Paket Catering</span>
                                <span className="font-semibold">Rp {(bookingDetails.data.cateringTier?.price || 0).thousands()}</span>
                            </div>
                        </div>

                        <div className="flex relative mb-2">
                            <span className="absolute left-0 bottom-2 top-2 aspect-square flex items-center justify-center text-color2">
                                <Clock />
                            </span>
                            <div className="pl-12 flex flex-col w-full justify-center pr-4 h-17.25 rounded-2xl bg-gray3">
                                <span className="text-sm text-gray2">Duration</span>
                                <span className="font-semibold">{`${bookingDetails.data.cateringTier?.duration || 0} Day${(bookingDetails.data.cateringTier?.duration || 0) > 1 ? "s" : ""}`} Regularly</span>
                            </div>
                        </div>

                        <div className="flex relative mb-2">
                            <span className="absolute left-0 bottom-2 top-2 aspect-square flex items-center justify-center text-color2">
                                <People />
                            </span>
                            <div className="pl-12 flex flex-col w-full justify-center pr-4 h-17.25 rounded-2xl bg-gray3">
                                <span className="text-sm text-gray2">Quantity</span>
                                <span className="font-semibold">{(bookingDetails.data.cateringTier?.quantity || 0).thousands()} People</span>
                            </div>
                        </div>

                        <div className="flex relative mb-2">
                            <span className="absolute left-0 bottom-2 top-2 aspect-square flex items-center justify-center text-color2">
                                <Truck />
                            </span>
                            <div className="pl-12 flex flex-col w-full justify-center pr-4 h-17.25 rounded-2xl bg-gray3">
                                <span className="text-sm text-gray2">Delivery</span>
                                <span className="font-semibold">Rp 0 (Free)</span>
                            </div>
                        </div>

                        <div className="flex relative mb-2">
                            <span className="absolute left-0 bottom-2 top-2 aspect-square flex items-center justify-center text-color2">
                                <Tax />
                            </span>
                            <div className="pl-12 flex flex-col w-full justify-center pr-4 h-17.25 rounded-2xl bg-gray3">
                                <span className="text-sm text-gray2">PPN 11%</span>
                                <span className="font-semibold">Rp {bookingDetails.data.total_tax_amount.thousands()}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col bg-white border border-gray1 rounded-2xl p-4">
                    <input
                        type="checkbox"
                        name="accordion"
                        id="proof-payment"
                        className="peer hidden"
                        defaultChecked
                    />
                    <label
                        htmlFor="proof-payment"
                        className="flex justify-between items-center cursor-pointer [--state-rotate:0deg] peer-checked:[--state-rotate:180deg]"
                    >
                        <h6 className="text-xl font-bold">Upload Proof of Payment</h6>
                        <span className="text-color2 flex items-center justify-center transition-all duration-300 peer-checked:rotate-180 bg-white border rounded-full p-2">
                            <CircleArrowDown />
                        </span>
                    </label>
                    <div className="flex flex-col gap-y-5 max-h-0 overflow-hidden transition-all duration-300 h-full peer-checked:mt-5 peer-checked:max-h-screen">
                        <span
                            className="relative w-97.5 aspect-video rounded-2xl overflow-hidden"
                        >
                            <img
                                src="/images/proof.png"
                                alt="wedding 2"
                                className=""
                            />
                            <Image
                                fill
                                src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${bookingDetails.data.proof}`}
                                alt={bookingDetails.data.name}
                                className="w-full h-full object-cover absolute"
                                sizes="(max-width:768px)100vw"
                                priority
                            />
                        </span>
                    </div>
                </div>

                <div className="sticky bottom-4 z-50 mb-8 px-4">
                    <div className="rounded-full flex justify-center bg-white shadow-[0px_12px_30px_0px_#07041517] p-4">
                        <a
                            href="https://wa.me/62876543219"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-color1 rounded-full flex items-center justify-center text-white px-6 py-3 font-semibold"
                        >
                            Contact Customer Service
                        </a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default OrdersFoundPage