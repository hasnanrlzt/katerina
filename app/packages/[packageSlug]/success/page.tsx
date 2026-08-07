import { checkBookingByTrxId, getPackageDetails } from "@/components/Packages/actions";
import { TBookingDetails } from "@/components/Packages/types";
import Receipt from "@/assets/images/receipt.svg";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

type Request = {
  params: Promise<{
    packageSlug: string;
  }>;
  searchParams: Promise<{
    "trx-id"?: string;
    phone?: string;
  }>;
};

export async function generateMetadata({
  params,
}: Request): Promise<Metadata> {
  const { packageSlug } = await params;

  const bookingDetails: { data: TBookingDetails | null } =
    await getPackageDetails(packageSlug);

  if (!bookingDetails.data) {
    return {
      title: "Not Found",
      description: "Booking not found",
    };
  }

  return {
    title: "Booking Found",
  };
}

export default async function BookingSuccessPage({
  params,
  searchParams,
}: Request) {
  const { packageSlug } = await params;

  const { phone, "trx-id": trxId } = await searchParams;

  if (!phone || !trxId) {
    notFound();
  }

  const bookingDetails =
    await checkBookingByTrxId(trxId, phone);

  if (!bookingDetails.data) {
    notFound();
  }

  return (
    <>
      <section className="relative h-75 w-full">
        <Image
          fill
          src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${bookingDetails.data.cateringPackage.thumbnail}`}
          alt={bookingDetails.data.cateringPackage.name ?? "Package"}
          className="object-cover"
          sizes="100vw"
          priority
        />

        <div className="absolute top-full left-0 right-0 z-20 mx-4 -translate-y-1/2 rounded-3xl bg-white p-4 shadow-[0px_12px_30px_0px_#07041517]">
          <span className="flex flex-col gap-y-2">
            <h1 className="flex gap-x-1">
              <span className="text-color2">
                <Receipt />
              </span>
              <span className="text-sm text-gray2">
                Booking Transaction ID
              </span>
            </h1>
            <span className="text-xl font-bold">{trxId}</span>
          </span>
        </div>
      </section>

      <section className="relative mt-16 flex flex-col items-center gap-y-4">
        <h2 className="text-center text-2xl font-bold">
          Booking Finished
        </h2>

        <p className="px-4 text-center text-gray2">
          Gunakan kode booking di atas untuk memeriksa status
          pemesanan.
        </p>

        <div className="flex flex-col gap-y-4">
          <Link
            href="/bookings"
            className="inline-flex items-center justify-center rounded-full bg-color1 px-5 py-3 text-white"
          >
            View My Booking
          </Link>

          <Link
            href={`/packages/${packageSlug}`}
            className="inline-flex items-center justify-center rounded-full border border-gray2 bg-white px-5 py-3"
          >
            Book Other Package
          </Link>
        </div>
      </section>
    </>
  );
}