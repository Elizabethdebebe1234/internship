import { createColumnHelper } from "@tanstack/react-table";
import type { BookingSummary } from "@/types/bookingStatus";
import { type DataTableFeatures } from "./data-table-features";
import { Badge } from "@/components/ui/badge";

const columnHelper = createColumnHelper<DataTableFeatures, BookingSummary>();

export const columns = columnHelper.columns([
  
  columnHelper.accessor("studentName", {
    header: "Student",
  }),
    

  columnHelper.accessor("instructorName", {
    header: "Instructor",
  }),
  columnHelper.accessor("date", {
    header: "Date",
  }),
  columnHelper.accessor("time", {
    header: "Time",
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue().toLowerCase();

      const statusStyles: Record<string, string> = {
        confirmed: "bg-green-100 text-green-700 hover:bg-green-100 border-green-200",
        cancelled: "bg-rose-100 text-rose-700 hover:bg-rose-100 border-rose-200",
        completed: "bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200",
      };

      return (
        <Badge
          variant="outline"
          className={`capitalize font-medium ${statusStyles[status] }`}
        >
          {status}
        </Badge>
      );
    },
  }),
]);
