import Link from "next/link";
import Image from "next/image";
import { getAllCategories } from "./actions";
import { TCategory } from "./types";

type Props = {};

function ContentCategory({ data }: { data: TCategory }) {
  return (
    <div className="relative flex flex-col items-center gap-y-2">
      <figure className="relative w-16 aspect-square">
        <Image
          fill
          src={`${process.env.NEXT_PUBLIC_HOST_API}/storage/${data.photo}`}
          alt={data.name}
          className="object-cover object-center"
          sizes="64px"
        />
      </figure>

      <span>{data.name}</span>

      {/* <Link
        href={`/categories/${data.slug}`}
        className="absolute inset-0"
      /> */}
      <Link
  href={`/categories/${data.slug}`}
  className="absolute inset-0"
/>
    </div>
  );
}

// export default async function Categories({ }: Props) {
//  const { data } = await getAllCategories();
//   return (
//     <section className="px-4">
//       <h2 className="mb-4 font-semibold">
//         Browse Category
//       </h2>

//       <div className="grid grid-cols-4 gap-4">
//         {data.map((category) => (
//           <ContentCategory
//             key={category.id}
//             data={category}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

export default async function Categories({}: Props) {
  const { data } = await getAllCategories();

  return (
    <section className="px-4">
      <h2 className="mb-4 font-semibold">
        Browse Category
      </h2>

      <div className="grid grid-cols-4 gap-4">
        {data.map((category) => (
          <ContentCategory
            key={category.id}
            data={category}
          />
        ))}
      </div>
    </section>
  );
}
