import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

import { Badge } from "@/components/ui/badge";
import type { Booking } from "@/types/booking";

interface BookingDetailsSheetProps {
  booking: Booking | undefined;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isLoading: boolean;
}

function BookingDetailsSheet({
  booking,
  open,
  onOpenChange,
  isLoading,
}: BookingDetailsSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto bg-white p-6 sm:max-w-md">
        <SheetHeader className="mb-6 border-b border-slate-200 pb-5">
          <SheetTitle className="text-xl font-bold text-slate-900">
            Booking Details
          </SheetTitle>
          <SheetDescription className="text-sm text-slate-500">
            Complete information about this driving lesson.
          </SheetDescription>
        </SheetHeader>

        {isLoading ? (
          <p className="py-8 text-center text-sm text-slate-500">
            Loading booking details...
          </p>
        ) : booking ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4 rounded-lg bg-slate-50 p-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Booking reference
                </span>
                <h2 className="mt-1 text-xl font-bold text-blue-700">
                  {booking.id}
                </h2>
              </div>

              <Badge
                variant="outline"
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                  booking.status === "confirmed"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : booking.status === "completed"
                      ? "border-blue-200 bg-blue-50 text-blue-700"
                      : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {booking.status}
              </Badge>
            </div>

            <section className="space-y-3">
              <h3 className="border-b border-slate-200 pb-2 text-sm font-bold text-slate-900">
                Student & Instructor
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <span className="text-xs font-medium text-slate-500">
                    Student name
                  </span>
                  <strong className="block text-sm text-slate-800">
                    {booking.studentName}
                  </strong>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-medium text-slate-500">
                    Instructor
                  </span>
                  <strong className="block text-sm text-slate-800">
                    {booking.instructorName}
                  </strong>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="border-b border-slate-200 pb-2 text-sm font-bold text-slate-900">
                Lesson Schedule
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-medium text-slate-500">
                    Date
                  </span>
                  <strong className="block text-sm text-slate-800">
                    {booking.date}
                  </strong>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-medium text-slate-500">
                    Time
                  </span>
                  <strong className="block text-sm text-slate-800">
                    {booking.time}
                  </strong>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="border-b border-slate-200 pb-2 text-sm font-bold text-slate-900">
                Pickup Location
              </h3>

              <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm font-medium text-blue-800">
                {booking.pickupLocation}
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="border-b border-slate-200 pb-2 text-sm font-bold text-slate-900">
                Lesson Notes
              </h3>

              <p className="rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                {booking.lessonNotes}
              </p>
            </section>
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-slate-500">
            Booking details not found.
          </p>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default BookingDetailsSheet;
