import {
  RouterBack,
  PreventScrolling,
  TModalPosRegistered,
  TModalRegistered,
} from "@/components/Modal";

type Request = {
  searchParams: Promise<{
    modal?: TModalRegistered;
    "modal-pos"?: TModalPosRegistered;
    [key: string]: string | undefined;
  }>;
};

export default async function Page({ searchParams }: Request) {
  const params = await searchParams;

  if (!params.modal) {
    return null;
  }

  let modalPosition = "items-center";

  let modalWrapper =
    "bg-white rounded-2xl p-4 flex flex-col gap-y-5 max-w-sm relative z-20";

  if (params["modal-pos"] === "bottom") {
    modalPosition = "items-end";

    modalWrapper =
      "bg-white rounded-t-2xl p-4 flex flex-col gap-y-5 max-w-sm w-full shadow-[0px_-12px_30px_0px_#0D082245]";
  }

  return (
    <>
      <div
        className={[
          "fixed inset-0 z-50 flex justify-center bg-color4/80",
          modalPosition,
        ].join(" ")}
      >
        <div className={modalWrapper}>
          {/* Isi modal */}
        </div>

        <RouterBack />
      </div>

      <PreventScrolling />
    </>
  );
}