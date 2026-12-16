export type BookingStatus = "confirmed" | "completed" | "cancelled";

export interface BookingSummary {
  id: string;
  studentName: string;
  instructorName: string;
  date: string;
  time: string;
  status: BookingStatus;
 
}

export interface Booking extends BookingSummary {
  pickupLocation: string;
  lessonNotes: string;
}
