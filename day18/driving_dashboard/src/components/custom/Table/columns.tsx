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
        confirmed: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200",
        pending: "bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200",
        cancelled: "bg-rose-100 text-rose-700 hover:bg-rose-100 border-rose-200",
        completed: "bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200",
      };

      return (
        <Badge
          variant="outline"
          className={`capitalize font-medium ${statusStyles[status] ?? "bg-slate-100 text-slate-700"}`}
        >
          {status}
        </Badge>
      );
    },
  }),
]);
