import Image from "next/image";
import Link from "next/link";
import { getCabins } from "../_lib/data-service";

export const metadata = {
  title: "Cabins",
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const cabins = await getCabins();

  return (
    <div className="max-w-7xl w-full mx-auto px-8 py-12">
      <h1 className="text-4xl mb-6 text-accent-400 font-medium">
        Our Luxury Cabins
      </h1>

      <p className="text-primary-200 text-lg mb-12 leading-relaxed">
        Cozy yet luxurious cabins, located right in the heart of
        nature. Discover your perfect getaway and enjoy breathtaking
        mountain views, peaceful forests, and unforgettable moments.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {cabins.map((cabin) => (
          <div
            key={cabin.id}
            className="flex flex-col sm:flex-row border border-primary-800"
          >
            <div className="relative min-h-56 sm:w-2/5 shrink-0">
              <Image
                src={cabin.image}
                alt={`Cabin ${cabin.name}`}
                fill
                sizes="(max-width: 640px) 100vw, 300px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col flex-1">
              <div className="bg-primary-900 px-6 py-5 flex-1">
                <h2 className="text-accent-400 text-2xl font-semibold mb-4">
                  Cabin {cabin.name}
                </h2>

                <p className="text-primary-200 mb-6">
                  For up to {cabin.maxCapacity} guests
                </p>

                <div className="flex items-baseline gap-3 justify-end">
                  <span className="text-3xl font-medium">
                    ${cabin.regularPrice - cabin.discount}
                  </span>

                  {cabin.discount > 0 && (
                    <span className="line-through text-primary-400">
                      ${cabin.regularPrice}
                    </span>
                  )}

                  <span className="text-primary-200">
                    / night
                  </span>
                </div>
              </div>

              <div className="bg-primary-950 border-t border-primary-800 text-right">
                <Link
                  href={`/cabins/${cabin.id}`}
                  className="inline-block px-6 py-4 hover:bg-accent-500 hover:text-primary-900 transition-all"
                >
                  Details & reservation &rarr;
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
