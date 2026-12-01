import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <div className="relative flex-1">
      <Image
        src="/bg.png"
        fill
        className="object-cover object-center"
        alt="Mountains and forests with two cabins"
        priority
      />

      <div className="relative z-10 text-center pt-32 px-4">
        <h1 className="text-7xl md:text-8xl text-primary-50 mb-10 tracking-tight font-normal">
          Welcome to paradise.
        </h1>

        <Link
          href="/cabins"
          className="bg-accent-500 px-8 py-6 text-primary-800 text-lg font-semibold hover:bg-accent-600 transition-all inline-block"
        >
          Explore luxury cabins
        </Link>
      </div>
    </div>
  );
}
