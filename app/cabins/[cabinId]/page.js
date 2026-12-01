import BookingForm from "../../_components/BookingForm";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCabin } from "../../_lib/data-service";
import { UsersIcon } from "@heroicons/react/24/solid";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { cabinId } = await params;
  const cabin = await getCabin(cabinId);

  return {
    title: cabin ? `Cabin ${cabin.name}` : "Cabin not found",
  };
}

export default async function Page({ params }) {
  const { cabinId } = await params;
  const cabin = await getCabin(cabinId);

  if (!cabin) notFound();

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      <Link
        href="/cabins"
        className="text-accent-400 hover:text-accent-300"
      >
        &larr; Back to all cabins
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8 border border-primary-800 p-6">
        <div className="relative min-h-96">
          <Image
            src={cabin.image}
            alt={`Cabin ${cabin.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-5xl text-accent-400 mb-8">
            Cabin {cabin.name}
          </h1>

          <p className="text-lg text-primary-200 leading-relaxed mb-8">
            {cabin.description}
          </p>

          <div className="flex items-center gap-3 mb-8">
            <UsersIcon className="h-6 w-6 text-accent-400" />
            <span className="text-lg">
              For up to {cabin.maxCapacity} guests
            </span>
          </div>

          <div className="flex items-baseline gap-4 mb-8">
            <span className="text-4xl text-accent-400">
              ${cabin.regularPrice - cabin.discount}
            </span>

            {cabin.discount > 0 && (
              <span className="text-xl line-through text-primary-400">
                ${cabin.regularPrice}
              </span>
            )}

            <span>/ night</span>
          </div>
        </div>
      </div>

      <h2 className="text-4xl text-accent-400 text-center mt-16 mb-8">
        Reserve Cabin {cabin.name}
      </h2>

      <BookingForm cabin={cabin} />
    </div>
  );
}

