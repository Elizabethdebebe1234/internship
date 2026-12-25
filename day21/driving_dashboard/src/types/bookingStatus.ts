


export type bookingStatus = "confirmed" | "completed" | "cancelled";

export interface BookingSummary {
    id: string;
    studentName: string;
    instructorName: string;
    date: string;
    time: string;
    status: bookingStatus;
    
}

export interface BookingFilters {
    search: string;
    status: bookingStatus;
}

export interface Booking extends BookingSummary { 
    pickupLocation: string;
    lessonNotes: string;
}

