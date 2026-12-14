import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBookings } from "@/api/bookingsApi";
import { Search } from "@/components/custom/Search";
import { Dashboard } from "@/components/custom/Dashboard";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: bookings = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["bookings"],
    queryFn: getBookings,
  });

  const searchedBookings = bookings.filter((booking) =>
    booking.studentName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Driving-School Booking Dashboard</h1>

      <Search value={searchQuery} onChange={setSearchQuery} />

      
      <Dashboard
        searchedBookings={searchedBookings}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
