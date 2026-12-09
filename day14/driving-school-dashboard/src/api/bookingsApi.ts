import type { Booking, BookingFilters, BookingSummary } from "@/types/booking";


const STORAGE_KEY = "driving_school_bookings_v1";

const SEED_BOOKINGS: Booking[] = [
  {
    id: "bk-101",
    studentName: "Abebe Bikila",
    instructorName: "Dawit Tadesse",
    date: "2026-12-10",
    time: "09:00 AM",
    status: "confirmed",
    studentPhone: "+251 911 234 567",
    pickupLocation: "Bole Medhanialem, Gate 2",
    lessonNotes: "Focus on parallel parking and roundabout lane discipline.",
  },
  {
    id: "bk-102",
    studentName: "Selamawit Bekele",
    instructorName: "Hanna Girma",
    date: "2026-12-10",
    time: "11:00 AM",
    status: "confirmed",
    studentPhone: "+251 912 345 678",
    pickupLocation: "Meskel Square, Main Entrance",
    lessonNotes: "Highway merging practice along Bole Ring Road.",
  },
  {
    id: "bk-103",
    studentName: "Yohannes Alemu",
    instructorName: "Dawit Tadesse",
    date: "2026-12-09",
    time: "02:00 PM",
    status: "completed",
    studentPhone: "+251 913 456 789",
    pickupLocation: "CMC Michael Square",
    lessonNotes: "Completed hill-start and reverse bay parking.",
  },
  {
    id: "bk-104",
    studentName: "Meron Haile",
    instructorName: "Bereket Solomon",
    date: "2026-12-08",
    time: "10:00 AM",
    status: "cancelled",
    studentPhone: "+251 914 567 890",
    pickupLocation: "Kazanchis, Urael Church Junction",
    lessonNotes: "Student requested reschedule due to illness.",
  },
  // 👉 Add ~16 more realistic entries here to reach 20 total across confirmed, completed, and cancelled
];

function delay(ms = 350): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readBookings(): Booking[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_BOOKINGS));
    return SEED_BOOKINGS;
  }
  return JSON.parse(raw) as Booking[];
}

function writeBookings(bookings: Booking[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

export async function getBookings(
  filters: BookingFilters
): Promise<BookingSummary[]> {
  await delay();
  const all = readBookings();

  const query = filters.search.trim().toLowerCase();

  return all
    .filter((b) => {
      const matchesStatus =
        filters.status === "all" || b.status === filters.status;
      const matchesName =
        !query || b.studentName.toLowerCase().includes(query);
      return matchesStatus && matchesName;
    })
    .map(({ id, studentName, instructorName, date, time, status }) => ({
      id,
      studentName,
      instructorName,
      date,
      time,
      status,
    }));
}

export async function getBookingById(id: string): Promise<Booking> {
  await delay(250);
  const booking = readBookings().find((b) => b.id === id);
  if (!booking) {
    throw new Error(`Booking "${id}" not found.`);
  }
  return booking;
}

export async function cancelBooking(id: string): Promise<Booking> {
  await delay(400);
  // Always read the LATEST state from localStorage right before mutating!
  const all = readBookings();
  const index = all.findIndex((b) => b.id === id);

  if (index === -1) {
    throw new Error("Booking no longer exists.");
  }

  const current = all[index];

  // Critical guard for the Two-Tab Review Challenge:
  if (current.status !== "confirmed") {
    throw new Error(
      `Cannot cancel booking: status is already "${current.status}".`
    );
  }

  const updated: Booking = { ...current, status: "cancelled" };
  all[index] = updated;
  writeBookings(all);

  return updated;
}
