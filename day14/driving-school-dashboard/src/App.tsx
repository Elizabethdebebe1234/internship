import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getBookings, getBookingById, cancelBooking } from "@/api/bookingsApi";
import type { BookingStatus } from "@/types/booking";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

function statusVariant(status: BookingStatus) {
  if (status === "confirmed") return "default";
  if (status === "completed") return "secondary";
  return "destructive";
}

export default function App() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<BookingStatus | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const queryClient = useQueryClient();

  const bookingsQuery = useQuery({
    queryKey: ["bookings", { search, status }],
    queryFn: () => getBookings({ search, status }),
  });

  const detailQuery = useQuery({
    queryKey: ["booking", selectedId],
    queryFn: () => getBookingById(selectedId!),
    enabled: Boolean(selectedId),
  });

  const cancelMutation = useMutation({
    mutationFn: (id: string) => cancelBooking(id),
    onSuccess: (updatedBooking) => {
      queryClient.setQueryData(["booking", updatedBooking.id], updatedBooking);
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      setConfirmOpen(false);
    },
    onError: () => {
      setConfirmOpen(false);
      if (selectedId) {
        queryClient.invalidateQueries({ queryKey: ["booking", selectedId] });
        queryClient.invalidateQueries({ queryKey: ["bookings"] });
      }
    },
  });

  function handleSelectRow(id: string) {
    cancelMutation.reset();
    setSelectedId(id);
  }

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Driving-School Bookings</h1>
        <p className="text-sm text-muted-foreground">
          Search lessons, inspect pickup details, and manage cancellations.
        </p>
      </div>

      {/* Search & Status Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="Search student name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:max-w-xs"
        />

        <Select
          value={status}
          onValueChange={(val) => setStatus(val as BookingStatus | "all")}
        >
          <SelectTrigger className="sm:w-[180px]">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bookings Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Instructor</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookingsQuery.isLoading && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8">
                  Loading bookings...
                </TableCell>
              </TableRow>
            )}

            {bookingsQuery.isError && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 space-y-2">
                  <p className="text-destructive">
                    Error: {bookingsQuery.error.message}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => bookingsQuery.refetch()}
                  >
                    Retry
                  </Button>
                </TableCell>
              </TableRow>
            )}

            {bookingsQuery.data && bookingsQuery.data.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-8 text-muted-foreground"
                >
                  No bookings found matching your filters.
                </TableCell>
              </TableRow>
            )}

            {bookingsQuery.data?.map((booking) => (
              <TableRow
                key={booking.id}
                onClick={() => handleSelectRow(booking.id)}
                className="cursor-pointer hover:bg-muted/50"
              >
                <TableCell className="font-medium">
                  {booking.studentName}
                </TableCell>
                <TableCell>{booking.instructorName}</TableCell>
                <TableCell>{booking.date}</TableCell>
                <TableCell>{booking.time}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(booking.status)}>
                    {booking.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Details Side Sheet */}
      <Sheet
        open={Boolean(selectedId)}
        onOpenChange={(open) => {
          if (!open && !cancelMutation.isPending) {
            setSelectedId(null);
            cancelMutation.reset();
          }
        }}
      >
        <SheetContent>
          <SheetHeader>
            <SheetTitle>
              {detailQuery.data?.studentName ?? "Lesson Details"}
            </SheetTitle>
            <SheetDescription>Booking ID: {selectedId}</SheetDescription>
          </SheetHeader>

          {detailQuery.isLoading && (
            <p className="mt-6 text-sm text-muted-foreground">
              Loading pickup details...
            </p>
          )}

          {detailQuery.isError && (
            <p className="mt-6 text-sm text-destructive">
              Error: {detailQuery.error.message}
            </p>
          )}

          {detailQuery.data && (
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs text-muted-foreground uppercase">Status</p>
                <Badge
                  variant={statusVariant(detailQuery.data.status)}
                  className="mt-1 capitalize"
                >
                  {detailQuery.data.status}
                </Badge>
              </div>

              <div>
                <p className="text-xs text-muted-foreground uppercase">
                  Instructor & Schedule
                </p>
                <p className="font-medium">
                  {detailQuery.data.instructorName} — {detailQuery.data.date} at{" "}
                  {detailQuery.data.time}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground uppercase">
                  Student Phone
                </p>
                <p className="font-medium">{detailQuery.data.studentPhone}</p>
              </div>

                            <div>
                <p className="text-xs text-muted-foreground uppercase">
                  Pickup Location
                </p>
                <p className="font-medium">{detailQuery.data.pickupLocation}</p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground uppercase">
                  Lesson Notes
                </p>
                <p className="text-sm">{detailQuery.data.lessonNotes}</p>
              </div>

              {cancelMutation.isError && (
                <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm">
                  {cancelMutation.error.message}
                </div>
              )}

              {detailQuery.data.status === "confirmed" && (
                <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
                  <AlertDialogTrigger
                    render={
                      <Button
                        variant="destructive"
                        className="w-full"
                        disabled={cancelMutation.isPending}
                      />
                    }
                  >
                    Cancel Lesson
                  </AlertDialogTrigger>

                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Cancel this lesson?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will cancel{" "}
                        <strong>{detailQuery.data.studentName}</strong>
                        {"'s lesson on "}
                        {detailQuery.data.date} at {detailQuery.data.time}. This
                        action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                      <AlertDialogCancel disabled={cancelMutation.isPending}>
                        Keep Lesson
                      </AlertDialogCancel>
                      <AlertDialogAction
                        disabled={cancelMutation.isPending}
                        onClick={() => {
                          cancelMutation.mutate(detailQuery.data!.id);
                        }}
                      >
                        {cancelMutation.isPending
                          ? "Cancelling..."
                          : "Yes, Cancel Lesson"}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
