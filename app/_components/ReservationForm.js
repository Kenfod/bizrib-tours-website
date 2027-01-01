"use client";

import { differenceInDays, format } from "date-fns";
import { useReservation } from "./ReservationContext";
import { createBooking } from "../_lib/actions";
import SubmitButton from "./SubmitButton";
import Image from "next/image";

function ReservationForm({ tour, settings, user }) {
  const { range, resetRange, numGuests, setNumGuests } = useReservation();
  const { maxGuestsPerBooking } = settings;
  const { regularPrice, discount, id } = tour;

  const startDate = range?.from ? format(range.from, "yyyy-MM-dd") : undefined;
  const endDate = range?.to ? format(range.to, "yyyy-MM-dd") : undefined;

  // const numDays = differenceInDays(endDate, startDate);
  // const numDays = startDate && endDate ? differenceInDays(endDate, startDate) + 1 : 0;

  const numDays =
    range?.from && range?.to ? differenceInDays(range.to, range.from) + 1 : 0;
  const tourPrice = numGuests * (regularPrice - discount);

  const bookedData = {
    startDate,
    endDate,
    numDays,
    tourPrice,
    tourId: id,
  };

  const createBookingWithData = createBooking.bind(null, bookedData);

  return (
    <div className="scale-[1.01]">
      <div className="bg-primary-200 text-primary-800 px-16 py-2 flex justify-between items-center">
        <p>Logged in as</p>

        <div className="flex gap-4 items-center">
          <Image
            // Important to display google profile images
            referrerPolicy="no-referrer"
            className="h-8 rounded-full"
            src={user.image}
            alt={user.name}
            width={32}
            height={32}
          />
          <p>{user.name}</p>
        </div>
      </div>

      {/* <p>
        {String(range?.from)} to {String(range?.to)}
      </p> */}

      <form
        // action={createBookingWithData}
        action={async (formData) => {
          await createBookingWithData(formData);
          resetRange();
        }}
        className="bg-primary-900 py-10 px-16 text-lg flex gap-5 flex-col"
      >
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            value={numGuests}
            onChange={(e) => setNumGuests(Number(e.target.value))}
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="" key="">
              Select number of guests...
            </option>
            {Array.from({ length: maxGuestsPerBooking }, (_, i) => i + 1).map(
              (x) => (
                <option value={x} key={x}>
                  {x} {x === 1 ? "guest" : "guests"}
                </option>
              ),
            )}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            Anything we should know about your trip?
          </label>
          <textarea
            name="observations"
            id="observations"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            placeholder="Any pets, allergies, special requirements, etc.?"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          {!(startDate && endDate) ? (
            <p className="text-primary-300 text-base">
              Start by selecting dates
            </p>
          ) : (
            <SubmitButton pendingLabel="Reserving...">Reserve now</SubmitButton>
          )}
        </div>
      </form>
    </div>
  );
}

export default ReservationForm;
