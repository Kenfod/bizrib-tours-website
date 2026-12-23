// import { unstable_noStore as noStore } from "next/cache";

import TourCard from "@/app/_components/TourCard";
import { getTours } from "../_lib/data-service";

async function TourList({ filter }) {
  // noStore();

  const tours = await getTours();

  if (!tours.length) return null;

  let displayedTours;
  if (filter === "all") displayedTours = tours;
  if (filter === "short")
    displayedTours = tours.filter((tour) => tour.maxCapacity <= 1);
  if (filter === "medium")
    displayedTours = tours.filter(
      (tour) => tour.maxCapacity >= 2 && tour.maxCapacity < 3,
    );
  if (filter === "long")
    displayedTours = tours.filter((tour) => tour.maxCapacity >= 3);

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
      {displayedTours.map((tour) => (
        <TourCard tour={tour} key={tour.id} />
      ))}
    </div>
  );
}

export default TourList;
