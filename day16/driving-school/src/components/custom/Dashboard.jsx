import { useState } from "react";
import { Filter } from "@/components/custom/Filter";
import { BookingsTable } from "@/components/custom/Table";

export function Dashboard({ searchedBookings, isLoading, error }) {
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredBookings = searchedBookings.filter((booking) =>
    statusFilter === "all" ? true : booking.status === statusFilter
  );

  return (
    <div className="space-y-6">
      <Filter value={statusFilter} 
              onChange={setStatusFilter} />

      <BookingsTable
        bookings={filteredBookings}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
