
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";

import type {
  BookingSummary,
  BookingStatus,
} from "@/types/booking";

interface BookingsTableProps {
  bookings: BookingSummary[];
  onSelectBooking: (id: string) => void;
}

function getStatusClass(status: BookingStatus): string {
  switch (status) {
    case "confirmed":
      return "border-green-200 bg-green-50 text-green-700";

    case "completed":
      return "border-blue-200 bg-blue-50 text-blue-700";

    case "cancelled":
      return "border-red-200 bg-red-50 text-red-700";

    default:
      return "";
  }
}

function BookingsTable({
  bookings,
  onSelectBooking,
}: BookingsTableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-slate-200">
      <Table className="w-full">
        <TableHeader>
          <TableRow className="bg-slate-50 hover:bg-slate-50">
            <TableHead className="whitespace-nowrap px-4 py-4 font-bold text-slate-700">
              Booking ID
            </TableHead>
            <TableHead className="whitespace-nowrap px-4 py-4 font-bold text-slate-700">
              Student
            </TableHead>
            <TableHead className="whitespace-nowrap px-4 py-4 font-bold text-slate-700">
              Instructor
            </TableHead>
            <TableHead className="whitespace-nowrap px-4 py-4 font-bold text-slate-700">
              Date
            </TableHead>
            <TableHead className="whitespace-nowrap px-4 py-4 font-bold text-slate-700">
              Time
            </TableHead>
            <TableHead className="whitespace-nowrap px-4 py-4 font-bold text-slate-700">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {bookings.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-28 text-center text-sm text-slate-500"
              >
                No bookings found.
              </TableCell>
            </TableRow>
          ) : (
            bookings.map((booking) => (
              <TableRow
                key={booking.id}
                className="cursor-pointer transition-colors hover:bg-slate-50"
                onClick={() => onSelectBooking(booking.id)}
              >
                <TableCell className="whitespace-nowrap px-4 py-4 font-semibold text-blue-700">
                  {booking.id}
                </TableCell>

                <TableCell className="whitespace-nowrap px-4 py-4 font-medium text-slate-800">
                  {booking.studentName}
                </TableCell>

                <TableCell className="whitespace-nowrap px-4 py-4 text-slate-600">
                  {booking.instructorName}
                </TableCell>

                <TableCell className="whitespace-nowrap px-4 py-4 text-slate-600">
                  {booking.date}
                </TableCell>

                <TableCell className="whitespace-nowrap px-4 py-4 text-slate-600">
                  {booking.time}
                </TableCell>

                <TableCell className="px-4 py-4">
                  <Badge
                    variant="outline"
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClass(booking.status)}`}
                  >
                    {booking.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default BookingsTable;
