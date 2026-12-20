import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBookings } from "@/api/bookingApi";
import type { bookingStatus } from "@/types/bookingStatus";
import BookingsTable from "./Table/data-table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const statusItems = [
  { label: "All Statuses", value: "all" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Cancelled", value: "cancelled" },
  { label: "Completed", value: "completed" },
];

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<bookingStatus | "all">(
    "all"
  );

  const {
    data: bookings = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["bookings", { search, status: selectedStatus }],
    queryFn: () => getBookings({ search, status: selectedStatus }),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <Input
          placeholder="Search student name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm bg-white"
        />

        <Select
          value={selectedStatus}
          onValueChange={(value) =>
            setSelectedStatus((value as bookingStatus | "all") ?? "all")
          }
        >
          <SelectTrigger className="w-[180px] bg-white">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Status</SelectLabel>
              {statusItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <BookingsTable
        bookings={bookings}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
