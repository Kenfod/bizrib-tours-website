import Image from "next/image";
import Link from "next/link";
import bg from "@/public/bg.png";

export default function Page() {
  return (
    <main className="mt-24">
      <div className="fixed inset-0 -z-10">
      <Image
        src={bg}
        fill
        sizes="100vw"
        priority
        className="object-cover object-top"
        placeholder="blur"
        alt="Zebras and antelops at Nairobi National Park"
        />
        </div>

      <div className="relative z-10 text-center">
        <h1 className="text-8xl text-primary-50 mb-10 tracking-tight font-normal">
          Welcome to Bizrib
        </h1>
        <Link
          href="/tours"
          className="bg-accent-500 px-8 py-6 text-primary-800 text-lg font-semibold hover:bg-accent-600 transition-all"
        >
          Explore our Wildlife Tours
        </Link>
      </div>
    </main>
  );
}
