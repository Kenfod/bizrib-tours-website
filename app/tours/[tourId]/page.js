import Reservation from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
import Tour from "@/app/_components/Tour";
import { getTour, getTours } from "@/app/_lib/data-service";
import { Suspense } from "react";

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

  return (
    <div className="max-w-6xl mx-auto mt-8">
      <Tour tour={tour} />

      <div>
        <h2 className="text-5xl font-semibold text-center mb-10 text-accent-400">
          Reserve Tour {tour.name} today. Pay on arrival.
        </h2>

        <Suspense fallback={<Spinner />}>
          <Reservation tour={tour} />
        </Suspense>
      </div>
    </div>
  );
}
