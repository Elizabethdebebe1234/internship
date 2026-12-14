import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { BookingStatus } from "@/types/booking";

interface FilterProps {
  status: BookingStatus | "all";
  onStatusChange: (value: BookingStatus | "all") => void;
}

function Filter({ status, onStatusChange }: FilterProps) {
  return (
    <Select
      value={status}
      onValueChange={(value) =>
        onStatusChange(value as BookingStatus | "all")
      }
    >
      <SelectTrigger className="h-11 w-[170px] rounded-lg border border-slate-200 bg-white px-4 text-[15px] font-bold text-gray-900 shadow-sm hover:bg-white focus:ring-2 focus:ring-blue-500">
        <SelectValue />
      </SelectTrigger>

      <SelectContent
        side="bottom"
        className="mt-1 w-[170px] rounded-lg border border-slate-200 bg-white p-1 shadow-lg"
      >
        <SelectItem
          value="all"
          className="min-h-10 cursor-pointer rounded-md bg-white text-sm font-bold text-gray-900 focus:bg-blue-50 focus:text-blue-700"
        >
          All statuses
        </SelectItem>

        <SelectItem
          value="confirmed"
          className="min-h-10 cursor-pointer rounded-md bg-white text-sm font-bold text-gray-900 focus:bg-blue-50 focus:text-blue-700"
        >
          Confirmed
        </SelectItem>

        <SelectItem
          value="completed"
          className="min-h-10 cursor-pointer rounded-md bg-white text-sm font-bold text-gray-900 focus:bg-blue-50 focus:text-blue-700"
        >
          Completed
        </SelectItem>

        <SelectItem
          value="cancelled"
          className="min-h-10 cursor-pointer rounded-md bg-white text-sm font-bold text-gray-900 focus:bg-blue-50 focus:text-blue-700"
        >
          Cancelled
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

export default Filter;
