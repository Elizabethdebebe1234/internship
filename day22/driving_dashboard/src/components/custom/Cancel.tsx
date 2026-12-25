import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelBooking } from "@/api/bookingApi";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";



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

interface CancelBookingProps {
  bookingId: string;
}

export function CancelBooking({
  bookingId,

 
}: CancelBookingProps) {
  const queryClient = useQueryClient();

  const cancelMutation = useMutation({
    mutationFn: () => cancelBooking(bookingId),
    onSuccess: () => {

     toast.success("Lesson cancelled successfully.");
     queryClient.invalidateQueries({ queryKey: ["bookings"] });
     queryClient.invalidateQueries({queryKey: ["booking", bookingId]})
   
    }
  });

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button variant="destructive" disabled={cancelMutation.isPending}>
            {cancelMutation.isPending ? "Cancelling..." : "Cancel Lesson"}
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel this driving lesson?</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to cancel this
            lesson? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Keep Lesson</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => cancelMutation.mutate()}
            disabled={cancelMutation.isPending}
          >
            Yes, Cancel Lesson
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
