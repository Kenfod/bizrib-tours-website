import { PencilSquareIcon } from "@heroicons/react/24/solid";
import {
  endOfDay,
  format,
  formatDistance,
  isPast,
  isToday,
  isWithinInterval,
  parseISO,
  startOfDay,
} from "date-fns";
import DeleteReservation from "./DeleteReservation";
import Image from "next/image";
import Link from "next/link";

export const formatDistanceFromNow = (dateStr) =>
  formatDistance(parseISO(dateStr), new Date(), {
    addSuffix: true,
  }).replace("about ", "");

function ReservationCard({ booking, onDelete }) {
  const {
    id,
    guestId,
    startDate,
    endDate,
    numDays,
    totalPrice,
    numGuests,
    status,
    created_at,
    tours: { name, image },
  } = booking;

  // const start = new Date(startDate);
  // const end = new Date(endDate);

  const start = parseISO(startDate);
  const end = parseISO(endDate);

  const now = new Date();

  const isOnTour = isWithinInterval(now, {
    start: startOfDay(start),
    end: endOfDay(end),
  });
  const isCompleted = !isOnTour && isPast(endOfDay(end));

  return (
    <div className="flex border border-primary-950">
      <div className="relative h-32 aspect-square">
        <Image
          src={image}
          alt={`Tour ${name}`}
          fill
          sizes="128px"
          className="object-cover border-r border-primary-950"
        />
      </div>

      <div className="flex-grow px-6 py-3 flex flex-col">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">
            {numDays} days in Tour {name}
          </h3>

          {isOnTour ? (
            <span className="bg-yellow-500 text-yellow-100 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm">
              on tour
            </span>
          ) : isCompleted ? (
            <span className="bg-red-500 text-red-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm">
              past
            </span>
          ) : (
            <span className="bg-green-500 text-green-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm">
              upcoming
            </span>
          )}
        </div>

        <p className="text-lg text-primary-300">
          {format(start, "EEE, MMM dd yyyy")} (
          {isToday(start) ? "Today" : formatDistanceFromNow(startDate)}) &mdash;{" "}
          {format(end, "EEE, MMM dd yyyy")}
        </p>

        <div className="flex gap-5 mt-auto items-baseline">
          <p className="text-xl font-semibold text-accent-400">${totalPrice}</p>
          <p className="text-primary-300">&bull;</p>
          <p className="text-lg text-primary-300">
            {numGuests} guest{numGuests > 1 && "s"}
          </p>
          <p className="ml-auto text-sm text-primary-400">
            Booked {format(new Date(created_at), "EEE, MMM dd yyyy, p")}
          </p>
        </div>
      </div>

      <div className="flex flex-col border-l border-primary-950 w-[100px]">
        {!isOnTour && !isCompleted ? (
          <>
            <Link
              href={`/account/reservations/edit/${id}`}
              className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 border-b border-primary-950 flex-grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
            >
              <PencilSquareIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
              <span className="mt-1">Edit</span>
            </Link>
            <DeleteReservation bookingId={id} onDelete={onDelete} />
          </>
        ) : null}
      </div>
    </div>
  );
}

export default ReservationCard;

// import { PencilSquareIcon } from "@heroicons/react/24/solid";
// import { format, formatDistance, isPast, isToday, parseISO } from "date-fns";
// import DeleteReservation from "./DeleteReservation";
// import Image from "next/image";
// import Link from "next/link";

// export const formatDistanceFromNow = (dateStr) =>
//   formatDistance(parseISO(dateStr), new Date(), {
//     addSuffix: true,
//   }).replace("about ", "");

// function ReservationCard({ booking }) {
//   const {
//     id,
//     guestId,
//     startDate,
//     endDate,
//     numDays,
//     totalPrice,
//     numGuests,
//     status,
//     created_at,
//     tours: { name, image },
//   } = booking;

//   return (
//     <div className="flex border border-primary-950">
//       <div className="relative h-32 aspect-square">
//         <Image
//           src={image}
//           alt={`Tour ${name}`}
//           fill
//           className="object-cover border-r border-primary-950"
//         />
//       </div>

//       <div className="flex-grow px-6 py-3 flex flex-col">
//         <div className="flex items-center justify-between">
//           <h3 className="text-xl font-semibold">
//             {numDays} days in Tour {name}
//           </h3>
//           {isPast(new Date(startDate)) ? (
//             <span className=" bg-red-500 text-red-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm">
//               past
//             </span>
//           ) : (
//             <span className="bg-green-500 text-green-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm">
//               upcoming
//             </span>
//           )}
//         </div>

//         <p className="text-lg text-primary-300">
//           {format(new Date(startDate), "EEE, MMM dd yyyy")} (
//           {isToday(new Date(startDate))
//             ? "Today"
//             : formatDistanceFromNow(startDate)}
//           ) &mdash; {format(new Date(endDate), "EEE, MMM dd yyyy")}
//         </p>

//         <div className="flex gap-5 mt-auto items-baseline">
//           <p className="text-xl font-semibold text-accent-400">${totalPrice}</p>
//           <p className="text-primary-300">&bull;</p>
//           <p className="text-lg text-primary-300">
//             {numGuests} guest{numGuests > 1 && "s"}
//           </p>
//           <p className="ml-auto text-sm text-primary-400">
//             Booked {format(new Date(created_at), "EEE, MMM dd yyyy, p")}
//           </p>
//         </div>
//       </div>

//       <div className="flex flex-col border-l border-primary-950 w-[100px]">
//         {!isPast(startDate) ? (
//           <>
//             <Link
//               href={`/account/reservations/edit/${id}`}
//               className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 border-b border-primary-950 flex-grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
//             >
//               <PencilSquareIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
//               <span className="mt-1">Edit</span>
//             </Link>
//             <DeleteReservation bookingId={id} />
//           </>
//         ) : null}
//       </div>
//     </div>
//   );
// }

// export default ReservationCard;
