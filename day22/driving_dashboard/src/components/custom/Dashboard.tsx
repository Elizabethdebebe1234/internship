import { useState } from "react";
import { useQuery , useQueryClient } from "@tanstack/react-query";
import { getBookings } from "@/api/bookingApi";
import type { bookingStatus } from "@/types/bookingStatus";
import BookingsTable from "./Table/data-table";
import { Input } from "@/components/ui/input";
import { BookingDetailsSheet } from "@/components/custom/ViewDetails";
import { toast } from "sonner";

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
  const [status, setStatus] = useState<bookingStatus | "all"> ("all");
  const [selectedId, setSelectedId] = useState<string | null> (null);

  const queryClient = useQueryClient();

  window.onstorage = (event) => {
    if (event.key === "driving_school_storage") {
      
      toast.info("One booking has been already cancelled");
      queryClient.invalidateQueries({queryKey: ["bookings"]});
      queryClient.invalidateQueries({queryKey: ["booking"]})
    }
  };

  const {
    data: bookings = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["bookings", { search,  status }],
    queryFn: () => getBookings({ search,  status }),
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
          value={status}
          onValueChange={(value) =>
            setStatus((value as bookingStatus | "all") ?? "all")
          }
        >
          <SelectTrigger className="w-[180px] bg-white">
            <SelectValue placeholder="" />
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
        onSelectBooking={(id) => setSelectedId(id)}
      />

      <BookingDetailsSheet
  selectedId={selectedId}
  onClose={() => setSelectedId(null)}
/>
   
    </div>
  );
}
