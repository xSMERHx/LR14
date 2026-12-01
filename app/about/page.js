import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About",
};

export default function Page() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-5 gap-x-16 gap-y-20 text-lg items-center">
      <div className="md:col-span-3">
        <h1 className="text-4xl mb-10 text-accent-400 font-medium">
          Welcome to The Wild Oasis
        </h1>

        <div className="space-y-8">
          <p>
            Where nature's beauty and comfortable living blend
            seamlessly. Hidden away in the heart of the mountains,
            this is your paradise away from home.
          </p>

          <p>
            Enjoy the peaceful atmosphere, beautiful forests,
            and breathtaking mountain views from our luxury cabins.
          </p>

          <p>
            Reconnect with nature and create unforgettable
            memories with your family and friends.
          </p>
        </div>
      </div>

      <div className="md:col-span-2">
        <Image
          src="/about-1.jpg"
          alt="Luxury cabin in the mountains"
          width={800}
          height={600}
          className="w-full h-auto"
        />
      </div>

      <div className="md:col-span-2">
        <Image
          src="/about-2.jpg"
          alt="The Wild Oasis surrounded by nature"
          width={800}
          height={600}
          className="w-full h-auto"
        />
      </div>

      <div className="md:col-span-3">
        <h2 className="text-4xl mb-10 text-accent-400 font-medium">
          Managed by our family
        </h2>

        <p className="mb-8">
          Our goal is to provide a unique experience where
          every guest feels welcome and comfortable.
          Discover the perfect place to relax and enjoy nature.
        </p>

        <Link
          href="/cabins"
          className="inline-block bg-accent-500 text-primary-800 px-8 py-5 font-semibold hover:bg-accent-600 transition-all"
        >
          Explore our luxury cabins
        </Link>
      </div>
    </div>
  );
}
