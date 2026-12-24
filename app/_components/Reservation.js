import { getBookedDatesByTourId, getSettings } from "../_lib/data-service";
import DateSelector from "./DateSelector";
import ReservationForm from "./ReservationForm";

async function Reservation({ tour }) {
  const [settings, bookedDates] = await Promise.all([
    getSettings(),
    getBookedDatesByTourId(tour.id),
  ]);

  return (
    <div className="grid grid-cols-2 border border-primary-800 min-h-[400px]">
      <DateSelector 
      settings={settings} 
      bookedDates={bookedDates} 
      tour={tour} 
      />
      <ReservationForm tour={tour} />
    </div>
  );
}

export default Reservation;
