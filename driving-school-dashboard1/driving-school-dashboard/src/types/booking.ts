
export type BookingStatus =
  | "confirmed"
  | "completed"
  | "cancelled";

export interface Booking {
  id: string;
  studentName: string;
  instructorName: string;
  date: string;
  time: string;
  status: BookingStatus;
  studentId: string;
  pickupLocation: string;
  lessonNotes: string;
}

export interface BookingSummary {
  id: string;
  studentName: string;
  instructorName: string;
  date: string;
  time: string;
  status: BookingStatus;
}

export interface BookingFilters {
  search?: string;
  status?: BookingStatus | "all";
}
