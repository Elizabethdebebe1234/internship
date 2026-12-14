
import type {
  Booking,
  BookingSummary,
} from "../types/booking";

const STORAGE_KEY = "bookings";

const initialBookings: Booking[] = [
  {
    id: "BK001",
    studentName: "Abel Bekele",
    instructorName: "Daniel Tesfaye",
    date: "2026-12-12",
    time: "09:00 AM",
    status: "confirmed",
    studentId: "ST001",
    pickupLocation: "Bole, Addis Ababa",
    lessonNotes: "Beginner driving lesson.",
  },
  {
    id: "BK002",
    studentName: "Hana Alemu",
    instructorName: "Michael Girma",
    date: "2026-12-13",
    time: "10:00 AM",
    status: "completed",
    studentId: "ST002",
    pickupLocation: "Kazanchis, Addis Ababa",
    lessonNotes: "Practiced parking.",
  },
  {
    id: "BK003",
    studentName: "Yonas Tadesse",
    instructorName: "Daniel Tesfaye",
    date: "2026-12-14",
    time: "11:00 AM",
    status: "cancelled",
    studentId: "ST003",
    pickupLocation: "Megenagna, Addis Ababa",
    lessonNotes: "Lesson cancelled by student.",
  },
  {
    id: "BK004",
    studentName: "Sara Mekonnen",
    instructorName: "Samuel Desta",
    date: "2026-12-15",
    time: "08:00 AM",
    status: "confirmed",
    studentId: "ST004",
    pickupLocation: "Piassa, Addis Ababa",
    lessonNotes: "Practice road signs.",
  },
  {
    id: "BK005",
    studentName: "Dawit Haile",
    instructorName: "Michael Girma",
    date: "2026-12-16",
    time: "02:00 PM",
    status: "completed",
    studentId: "ST005",
    pickupLocation: "CMC, Addis Ababa",
    lessonNotes: "Practiced reversing.",
  },
  {
    id: "BK006",
    studentName: "Martha Kebede",
    instructorName: "Samuel Desta",
    date: "2026-12-17",
    time: "09:00 AM",
    status: "confirmed",
    studentId: "ST006",
    pickupLocation: "Sarbet, Addis Ababa",
    lessonNotes: "Basic vehicle controls.",
  },
  {
    id: "BK007",
    studentName: "Henok Abebe",
    instructorName: "Daniel Tesfaye",
    date: "2026-12-18",
    time: "10:00 AM",
    status: "cancelled",
    studentId: "ST007",
    pickupLocation: "Mexico, Addis Ababa",
    lessonNotes: "Student unavailable.",
  },
  {
    id: "BK008",
    studentName: "Rahel Worku",
    instructorName: "Michael Girma",
    date: "2026-12-19",
    time: "11:00 AM",
    status: "confirmed",
    studentId: "ST008",
    pickupLocation: "Lideta, Addis Ababa",
    lessonNotes: "Practice changing lanes.",
  },
  {
    id: "BK009",
    studentName: "Bereket Fikru",
    instructorName: "Samuel Desta",
    date: "2026-12-20",
    time: "01:00 PM",
    status: "completed",
    studentId: "ST009",
    pickupLocation: "Bole, Addis Ababa",
    lessonNotes: "Practiced turning.",
  },
  {
    id: "BK010",
    studentName: "Eden Solomon",
    instructorName: "Daniel Tesfaye",
    date: "2026-12-21",
    time: "03:00 PM",
    status: "confirmed",
    studentId: "ST010",
    pickupLocation: "Gerji, Addis Ababa",
    lessonNotes: "Highway driving basics.",
  },
  {
    id: "BK011",
    studentName: "Nahom Girma",
    instructorName: "Michael Girma",
    date: "2026-12-22",
    time: "09:00 AM",
    status: "completed",
    studentId: "ST011",
    pickupLocation: "Summit, Addis Ababa",
    lessonNotes: "Practiced parking.",
  },
  {
    id: "BK012",
    studentName: "Liya Tesfaye",
    instructorName: "Samuel Desta",
    date: "2026-12-23",
    time: "10:00 AM",
    status: "cancelled",
    studentId: "ST012",
    pickupLocation: "Mexico, Addis Ababa",
    lessonNotes: "Lesson rescheduled.",
  },
  {
    id: "BK013",
    studentName: "Biruk Alemayehu",
    instructorName: "Daniel Tesfaye",
    date: "2026-12-24",
    time: "11:00 AM",
    status: "confirmed",
    studentId: "ST013",
    pickupLocation: "Bole, Addis Ababa",
    lessonNotes: "Practice intersections.",
  },
  {
    id: "BK014",
    studentName: "Tigist Demissie",
    instructorName: "Michael Girma",
    date: "2026-12-25",
    time: "08:00 AM",
    status: "completed",
    studentId: "ST014",
    pickupLocation: "Kazanchis, Addis Ababa",
    lessonNotes: "Basic road driving.",
  },
  {
    id: "BK015",
    studentName: "Robel Assefa",
    instructorName: "Samuel Desta",
    date: "2026-12-26",
    time: "02:00 PM",
    status: "confirmed",
    studentId: "ST015",
    pickupLocation: "CMC, Addis Ababa",
    lessonNotes: "Practice reversing.",
  },
  {
    id: "BK016",
    studentName: "Mimi Yohannes",
    instructorName: "Daniel Tesfaye",
    date: "2026-12-27",
    time: "09:00 AM",
    status: "cancelled",
    studentId: "ST016",
    pickupLocation: "Piassa, Addis Ababa",
    lessonNotes: "Student requested cancellation.",
  },
  {
    id: "BK017",
    studentName: "Kalkidan Tola",
    instructorName: "Michael Girma",
    date: "2026-12-28",
    time: "10:00 AM",
    status: "confirmed",
    studentId: "ST017",
    pickupLocation: "Sarbet, Addis Ababa",
    lessonNotes: "Practice changing gears.",
  },
  {
    id: "BK018",
    studentName: "Samuel Bekele",
    instructorName: "Samuel Desta",
    date: "2026-12-29",
    time: "11:00 AM",
    status: "completed",
    studentId: "ST018",
    pickupLocation: "Megenagna, Addis Ababa",
    lessonNotes: "Practiced road signs.",
  },
  {
    id: "BK019",
    studentName: "Almaz Kebede",
    instructorName: "Daniel Tesfaye",
    date: "2026-12-30",
    time: "01:00 PM",
    status: "confirmed",
    studentId: "ST019",
    pickupLocation: "Gerji, Addis Ababa",
    lessonNotes: "Beginner driving practice.",
  },
  {
    id: "BK020",
    studentName: "Getachew Worku",
    instructorName: "Michael Girma",
    date: "2026-12-31",
    time: "03:00 PM",
    status: "completed",
    studentId: "ST020",
    pickupLocation: "Lideta, Addis Ababa",
    lessonNotes: "Final driving practice.",
  },
];


function saveBookings(bookings: Booking[]): void {
  localStorage.setItem(STORAGE_KEY, 
    JSON.stringify(bookings));
}

function getStoredBookings(): Booking[] {
  const data = localStorage.getItem(STORAGE_KEY);

  if (data === null) {
    saveBookings(initialBookings);
    return initialBookings;
  }

  return JSON.parse(data) as Booking[];
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => 
    setTimeout(resolve, ms));
}

export async function getBookings(): Promise<BookingSummary[]> {
  await delay(300);

  const bookings = getStoredBookings();

  return bookings.map((booking) => ({
    id: booking.id,
    studentName: booking.studentName,
    instructorName: booking.instructorName,
    date: booking.date,
    time: booking.time,
    status: booking.status,
  }));
}

// Get one complete booking by ID
export async function getBookingById(
  id: string
): Promise<Booking> {
  await delay(300);

  const bookings = getStoredBookings();

  const booking = bookings.find((booking) => booking.id === id);

  if (!booking) {
    throw new Error("Booking not found");
  }

  return booking;
}
