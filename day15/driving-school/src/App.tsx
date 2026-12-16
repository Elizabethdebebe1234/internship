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
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Driving-School Booking Dashboard</h1>

      <BookingsTable
        bookings={bookings}
        isLoading={isLoading}
        error={error}
        
      />


    </div>
  );
}
