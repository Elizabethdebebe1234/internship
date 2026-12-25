import { useQuery } from "@tanstack/react-query";
import { getBookingById } from "@/api/bookingApi"; 
import { Button } from "@/components/ui/button";
import { CancelBooking } from "@/components/custom/cancel";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface BookingDetailsSheetProps {
  selectedId: string | null;
  onClose: () => void;
}


export function BookingDetailsSheet({
  selectedId,
  onClose,
}: BookingDetailsSheetProps) {
  const {
    data: booking,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["booking", selectedId],
    queryFn: () => getBookingById(selectedId),
    
  });

  return (
    <Sheet
      open={Boolean(selectedId)}
      onOpenChange={(isOpen) => !isOpen && onClose()}
    >
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Booking Details</SheetTitle>
          <SheetDescription>
            Lesson schedule, pickup location, and instructor notes.
          </SheetDescription>
        </SheetHeader>

        

        <div className="grid flex-1 auto-rows-min gap-5 overflow-y-auto px-4 py-4">
          {isLoading && (
            <p className="text-sm text-muted-foreground">Loading details...</p>
          )}

          {error && (
            <p className="text-sm text-destructive">
              Could not load booking details.
            </p>
          )}

          {booking && (
            <>
              <div className="grid gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Booking ID
                </span>
                <p className="text-sm font-semibold">{booking.id}</p>
              </div>

              <div className="grid gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Status
                </span>
                <p className="text-sm font-medium capitalize">
                  {booking.status}
                </p>
              </div>

              <div className="grid gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Student Name
                </span>
                <p className="text-sm font-medium">{booking.studentName}</p>
              </div>

              <div className="grid gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Instructor Name
                </span>
                <p className="text-sm font-medium">{booking.instructorName}</p>
              </div>

              <div className="grid gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Date & Time
                </span>
                <p className="text-sm">
                  {booking.date} at {booking.time}
                </p>
              </div>

              <div className="grid gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Pickup Location
                </span>
                <p className="text-sm font-medium">{booking.pickupLocation}</p>
              </div>

              <div className="grid gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Lesson Notes
                </span>
                <p className="text-sm text-muted-foreground">
                  {booking.lessonNotes}
                </p>
              </div>
            </>
          )}
        </div>

        <SheetFooter className="flex gap-2">
  {booking?.status === "confirmed" && (
    <CancelBooking
      bookingId={booking.id}
      
    />
  )}

  <SheetClose render={<Button variant="outline">Close</Button>} />
</SheetFooter>

      </SheetContent>
    </Sheet>
  );
}
