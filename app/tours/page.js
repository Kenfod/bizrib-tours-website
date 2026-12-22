import { Suspense } from "react";
import TourList from "../_components/TourList";
import Spinner from "../_components/Spinner";

// export const revalidate = 3600;
export const revalidate = 60;

export const metadata = {
  title: "Tours",
};

export default function Page() {
  return (
    <div>
      <h1 className="text-4xl mb-5 text-accent-400 font-medium">
        Our Wildlife Tours
      </h1>
      <p className="text-primary-200 text-lg mb-10">
        Experience the pinnacle of elegance and comfort with Bizrib Tours, where
        we put your rest and well-being first by providing the best tour
        services. In a pleasant, welcoming environment, our dedicated team
        ensures you have a memorable experience of Kenya&apos;s finest wildlife.
        Our goal is to empower you to have the most fulfilling tour with the
        support and attention you deserve. Welcome to Bizrib!
      </p>
      <>
        <Suspense
          fallback={
            <div className="grid items-center justify-center">
              <Spinner />
              <p className="text-xl text-primary-200">
                Loading our Wildlife Tours data...
              </p>
            </div>
          }
        >
          <TourList />
        </Suspense>
      </>
    </div>
  );
}
