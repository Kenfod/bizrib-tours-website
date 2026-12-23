import Image from "next/image";
import Image1 from "@/public/about-1.png";
import { getTours } from "../_lib/data-service";
// import Image2 from "@/public/about-2.png";

export const revalidate = 86400;

export const metadata = {
  title: "About",
};

export default async function Page() {
  const tours = await getTours();

  return (
    <div className="grid grid-cols-5 gap-x-24 gap-y-32 text-lg items-center">
      <div className="col-span-3">
        <h1 className="text-4xl mb-10 text-accent-400 font-medium">
          Welcome to Bizrib Tours
        </h1>

        <div className="space-y-8">
          <p>
            Bizrib Tours was founded with a simple mission: to connect travelers
            with Kenya&apos;s untamed beauty and warm hospitality. From
            thrilling game drives across the Maasai Mara and Amboseli to
            sun-drenched escapes along the Diani coast, our {tours.length} Tour
            Trips are a curation of unforgettable journeys designed around
            comfort, authenticity, and wonder.
          </p>
          <p>
            Our experienced local guides bring every destination to life,
            sharing deep knowledge of Kenya&apos;s diverse wildlife, rich
            cultural heritage, and hidden gems. Whether you prefer seamless
            Standard Gauge Railway (SGR) coastal transfers or rugged overland
            safaris, every itinerary is thoughtfully tailored to your pace.
          </p>
          <p>
            At Bizrib Tours, we put your rest and well-being first. From your
            very first inquiry to your safe return home, our dedicated team
            handles every detail—so you can simply dream, explore, and discover
            the very best of East Africa.
          </p>
        </div>
      </div>

      {/* FOR STATIC IMAGE */}
      <div className="col-span-2">
        <Image
          src={Image1}
          placeholder="blur"
          quality={80}
          alt="Two tourists on a 4x4  Bizrib Tours safari"
        />
      </div>

      {/* FOR AN IMAGE WITH URL */}
      <div className="relative aspect-square col-span-2">
        <Image
          src="/about-2.png"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 40vw"
          alt="Portrait photo of Bizrib Tours management staff"
        />
      </div>

      <div className="col-span-3">
        <h1 className="text-4xl mb-10 text-accent-400 font-medium">
          Our Journey
        </h1>

        <div className="space-y-8">
          <p>
            Bizrib Tours began with a deep passion for sharing Kenya&apos;s
            extraordinary landscapes and warm hospitality with travelers from
            around the world. What started as a dedicated local initiative
            guiding guests through Nairobi&apos;s iconic wildlife parks has
            grown into a trusted tour operator spanning the Maasai Mara,
            Amboseli, Tsavo, and the Kenyan coast.
          </p>
          <p>
            Over the years, we have continuously refined every journey—blending
            seamless SGR rail connections, curated safari itineraries, and
            attentive personal service. Today, our mission remains unchanged: to
            craft effortless, memorable adventures where every guest feels at
            home.
          </p>

          <div>
            <a
              href="/tours"
              className="inline-block mt-4 bg-accent-500 px-8 py-5 text-primary-800 text-lg font-semibold hover:bg-accent-600 transition-all"
            >
              Explore our Wildlife Tours
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
