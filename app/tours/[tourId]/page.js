import Image from "next/image";
import { getTour, getTours } from "@/app/_lib/data-service";
import { ClockIcon, EyeSlashIcon, MapPinIcon } from "@heroicons/react/24/solid";
import TextExpander from "@/app/_components/TextExpander";

export async function generateMetadata({ params }) {
  const { name } = await getTour(params.tourId);
  return { title: `Tour ${name}` };
}

export async function generateStaticParams() {
  const tours = await getTours();

  const ids = tours.map((tour) => ({
    tourId: String(tour.id),
  }));

  return ids;
}

export default async function Page({ params }) {
  const tour = await getTour(params.tourId);

  const { id, name, maxCapacity, regularPrice, discount, image, description } =
    tour;

  return (
    <div className="max-w-6xl mx-auto mt-8">
      <div className="grid grid-cols-[3fr_4fr] gap-20 border border-primary-800 py-3 px-10 mb-24">
        <div className="relative scale-[1.15] -translate-x-3">
          <Image
            src={image}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover"
            alt={`Tour ${name}`}
          />
        </div>

        <div>
          <h3 className="text-accent-100 font-black text-7xl mb-5 translate-x-[-254px] bg-primary-950 p-6 pb-1 w-[150%]">
            Tour {name}
          </h3>

          <p className="text-lg text-primary-300 mb-10">
            <TextExpander>{description}</TextExpander>
          </p>

          <ul className="flex flex-col gap-4 mb-7">
            <li className="flex gap-3 items-center">
              <ClockIcon className="h-5 w-5 text-primary-600" />
              <span className="text-lg">
                Trip for <span className="font-bold">{maxCapacity}</span> days
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <MapPinIcon className="h-5 w-5 text-primary-600" />
              <span className="text-lg">
                Explore the heart of{" "}
                <span className="font-bold">Africa&apos;s wildlife, </span>
                (Kenya)
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <EyeSlashIcon className="h-5 w-5 text-primary-600" />
              <span className="text-lg">
                Satisfaction <span className="font-bold">100%</span> guaranteed
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div>
        <h2 className="text-5xl font-semibold text-center">
          Reserve Tour today. Pay on arrival.
        </h2>
      </div>
    </div>
  );
}
