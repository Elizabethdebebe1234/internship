
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { getBookingById } from "@/api/bookingsApi";

import Search from "./Search";
import Filter from "./Filter";
import BookingsTable from "./BookingsTable";
import BookingDetailsSheet from "./BookingDetailsSheet";

import type {
  Booking,
  BookingStatus,
  BookingSummary,
} from "@/types/booking";

interface DashboardProps {
  bookings: BookingSummary[];
}

function Dashboard({ bookings }: DashboardProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<BookingStatus | "all">("all");

  const [selectedBookingId, setSelectedBookingId] =
    useState<string | null>(null);

  const searchText = search.trim();

  const searchedBookings =
    searchText === ""
      ? bookings
      : bookings.filter(
          (booking) =>
            booking.studentName
              .toLowerCase()
              .includes(searchText.toLowerCase()) ||
            booking.id
              .toLowerCase()
              .includes(searchText.toLowerCase())
        );

  const filteredBookings =
    !status || status === "all"
      ? searchedBookings
      : searchedBookings.filter(
          (booking) => booking.status === status
        );

  const {
    data: selectedBooking,
    isLoading: isDetailsLoading,
    isError: isDetailsError,
  } = useQuery<Booking>({
    queryKey: ["booking", selectedBookingId],
    queryFn: () => getBookingById(selectedBookingId!),
    enabled: selectedBookingId !== null,
  });

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
        <Search
          search={search}
          onSearchChange={setSearch}
        />

        <Filter
          status={status}
          onStatusChange={setStatus}
        />
      </div>

      <BookingsTable
        bookings={filteredBookings}
        onSelectBooking={setSelectedBookingId}
      />

      <BookingDetailsSheet
        booking={selectedBooking}
        open={selectedBookingId !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedBookingId(null);
          }
        }}
        isLoading={isDetailsLoading}
      />

      {isDetailsError && (
        <p className="mt-4 text-sm font-medium text-red-600">
          Could not load booking details.
        </p>
      )}
    </div>
  );
}

export default Dashboard;
