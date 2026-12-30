"use client";

import {
  differenceInDays,
  isPast,
  isSameDay,
  isWithinInterval,
} from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useReservation } from "./ReservationContext";

function isAlreadyBooked(range, datesArr) {
  return (
    range?.from &&
    range?.to &&
    datesArr.some((date) =>
      isWithinInterval(date, { start: range.from, end: range.to }),
    )
  );
}

function DateSelector({ settings, tour, bookedDates }) {
  const { range, setRange, numGuests, resetRange } = useReservation();

  const displayRange = isAlreadyBooked(range, bookedDates) ? {} : range;

  const { regularPrice, discount } = tour;

  const numDays =
    displayRange?.from && displayRange?.to
      ? differenceInDays(displayRange.to, displayRange.from)
      : 0;
  // const numDays = differenceInDays(range.to, range.from);
  const tourPrice = numGuests * (regularPrice - discount);

  const { minBookingLength, maxBookingLength } = settings;

  return (
    <div className="flex flex-col justify-between">
      <DayPicker
        className="pt-8 place-self-center max-w-full"
        mode="range"
        // onSelect={setRange}
        onSelect={(selectedRange) =>
          setRange(selectedRange ?? { from: undefined, to: undefined })
        }
        selected={displayRange}
        min={minBookingLength + 1}
        max={maxBookingLength}
        startMonth={new Date()}
        endMonth={new Date(new Date().getFullYear() + 5, 11)}
        captionLayout="dropdown"
        numberOfMonths={2}
        classNames={{
          months: "flex flex-row justify-center gap-3",
          month: "m-2 min-w-0",
          month_caption: "flex justify-center items-center h-10 font-medium",
          dropdowns: "flex items-center justify-center gap-2",
          month_grid: "w-full border-collapse",
          weekdays: "flex",
          weekday: "w-7 text-center text-sm font-medium",
          week: "flex w-full mt-0",
          day: "w-7 h-7 p-0 text-center",
          day_button: "w-7 h-7 p-0 text-sm rounded-full hover:bg-primary-200",
        }}
        disabled={(curDate) =>
          isPast(curDate) ||
          bookedDates.some((date) => isSameDay(date, curDate))
        }
        modifiersClassNames={{
          selected: "!bg-primary-400 !text-primary-800",
          range_start:
            "!bg-primary-500 !text-primary-900 font-bold !rounded-l-full",
          range_end:
            "!bg-primary-500 !text-primary-900 font-bold !rounded-r-full",
        }}
      />

      {/* <DayPicker
        className="pt-12 place-self-center"
        mode="range"
        onSelect={(selectedRange) =>
          setRange(selectedRange ?? { from: undefined, to: undefined })
        }
        selected={range}
        min={minBookingLength + 1}
        max={maxBookingLength}
        fromMonth={new Date()}
        fromDate={new Date()}
        toYear={new Date().getFullYear() + 5}
        captionLayout="dropdown"
        numberOfMonths={2}
      /> */}

      <div className="flex items-center justify-between px-8 bg-accent-500 text-primary-800 h-[72px]">
        <div className="flex items-baseline gap-6">
          <p className="flex gap-2 items-baseline">
            {discount > 0 ? (
              <>
                <span className="text-2xl">${regularPrice - discount}</span>
                <span className="line-through font-semibold text-primary-700">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-2xl">${regularPrice}</span>
            )}
            <span className="">/person</span>
          </p>
          {numDays ? (
            <>
              <p className="bg-accent-600 px-3 py-2 text-2xl">
                <span>&times;</span> <span>{numGuests}</span>
              </p>
              <p>
                <span className="text-lg font-bold uppercase">Total</span>{" "}
                <span className="text-2xl font-semibold">${tourPrice}</span>
              </p>
            </>
          ) : null}
        </div>

        {range?.from || range?.to ? (
          <button
            className="border border-primary-800 py-2 px-4 text-sm font-semibold"
            onClick={resetRange}
          >
            Clear
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default DateSelector;
