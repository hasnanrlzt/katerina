import {
  RouterBack,
  PreventScrolling,
  TModalPosRegistered,
  TModalRegistered,
} from "@/components/Modal";
import ModalFilterCategories from "@/components/Categories/ModalFilterCategories";
import ModalDetailTier from "@/components/Tiers/ModalDetailTier";

type Request = {
  searchParams: Promise<{
    modal?: TModalRegistered;
    "modal-pos"?: TModalPosRegistered;
    categorySlug?: string;
    packageSlug?: string;
    tierId?: string;
    [key: string]: string | undefined;
  }>;
};

export default async function Page({ searchParams }: Request) {
  const params = await searchParams;
  if (!params.modal) {
    return null;
  }

  let modalPosition = "items-center";

  let modalWrapper = "rounded-2xl p-4 flex flex-col gap-y-5 max-w-sm w-full relative";

  if (params["modal-pos"] === "bottom") {
    modalPosition = "items-end";
    modalWrapper =
      "relative z-20 bg-white rounded-t-2xl p-4 flex flex-col gap-y-5 max-w-sm w-full shadow-[0px_-12px_30px_0px_#0D082245]";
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
          {params.modal === "filter-category" && (
            <ModalFilterCategories
              categorySlug={params.categorySlug ?? ""}
            />
          )}

          {params.modal === "tier" && (
            <ModalDetailTier
              packageSlug={params.packageSlug ?? ""}
              tierId={params.tierId ?? ""}
            />
          )}
        </div>

        <RouterBack />
      </div>

      <PreventScrolling />
    </>
  );
}