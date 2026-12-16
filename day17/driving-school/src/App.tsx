import { useQuery } from "@tanstack/react-query";
import { getBookings } from "@/api/bookingsApi";
import { BookingsTable } from "@/components/custom/Table";

export default function App() {
  const {
    data: bookings = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["bookings"],
    queryFn: getBookings,
  });

  return (
    <div >
      <h1 className="font-bold">Driving-School Booking Dashboard</h1>

      <BookingsTable
        bookings={bookings}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
