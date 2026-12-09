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
  studentPhone: string;
  pickupLocation: string;
  lessonNotes: string;
}

export interface BookingFilters {
  search: string;
  status: BookingStatus | "all";
}
