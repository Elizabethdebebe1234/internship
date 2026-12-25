import type { BookingFilters, BookingSummary, Booking } from "@/types/bookingStatus";


const SEED_BOOKINGS: BookingSummary[] = [
    {
    id: "bk-101",
    studentName: "Abebe Bikila",
    instructorName: "Dawit Tadesse",
    date: "2026-12-11",
    time: "09:00 AM",
    status: "confirmed",
    pickupLocation: "Bole Medhanialem, Gate 2",
    lessonNotes: "Focus on parallel parking and roundabout lane discipline.",
  },
  {
    id: "bk-102",
    studentName: "Selamawit Bekele",
    instructorName: "Hanna Girma",
    date: "2026-12-11",
    time: "11:00 AM",
    status: "confirmed",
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
    pickupLocation: "Kazanchis, Urael Church Junction",
    lessonNotes: "Student requested cancellation due to schedule conflict.",
  },
  {
    id: "bk-105",
    studentName: "Natnael Tesfaye",
    instructorName: "Hanna Girma",
    date: "2026-12-12",
    time: "08:30 AM",
    status: "confirmed",
    pickupLocation: "Sarbet, Adams Pavilion",
    lessonNotes: "First city traffic session; check mirror signaling habits.",
  },
  {
    id: "bk-106",
    studentName: "Tigist Mulugeta",
    instructorName: "Bereket Solomon",
    date: "2026-12-12",
    time: "01:30 PM",
    status: "confirmed",
    pickupLocation: "Megenagna, Zefmesh Grand Mall",
    lessonNotes: "Practice three-point turns and tight street navigation.",
  },
  {
    id: "bk-107",
    studentName: "Samuel Kebede",
    instructorName: "Dawit Tadesse",
    date: "2026-12-07",
    time: "03:00 PM",
    status: "completed",
    pickupLocation: "Piassa, Edna Mall Old Cinema",
    lessonNotes: "Passed mock road test; ready for final exam booking.",
  },
  {
    id: "bk-108",
    studentName: "Bethlehem Assefa",
    instructorName: "Hanna Girma",
    date: "2026-12-13",
    time: "09:30 AM",
    status: "confirmed",
    pickupLocation: "Mexico Square, Wabi Shebelle Hotel",
    lessonNotes: "Clutch control and smooth gear shifting in heavy traffic.",
  },
  {
    id: "bk-109",
    studentName: "Elias Mekonnen",
    instructorName: "Bereket Solomon",
    date: "2026-12-06",
    time: "11:30 AM",
    status: "cancelled",
    pickupLocation: "22 Mazoria, Golagol Tower",
    lessonNotes: "Cancelled by student 24 hours in advance.",
  },
  {
    id: "bk-110",
    studentName: "Hanna Wolde",
    instructorName: "Dawit Tadesse",
    date: "2026-12-13",
    time: "04:00 PM",
    status: "confirmed",
    pickupLocation: "Gerji, Imperial Hotel",
    lessonNotes: "Evening rush-hour lane discipline and safe following distance.",
  },
  {
    id: "bk-111",
    studentName: "Robel Getachew",
    instructorName: "Hanna Girma",
    date: "2026-12-05",
    time: "10:00 AM",
    status: "completed",
    pickupLocation: "Summit, Safari Junction",
    lessonNotes: "Completed highway speed control and emergency braking drill.",
  },
  {
    id: "bk-112",
    studentName: "Lidya Dereje",
    instructorName: "Bereket Solomon",
    date: "2026-12-14",
    time: "08:00 AM",
    status: "confirmed",
    pickupLocation: "Kaliti, Total Fuel Station",
    lessonNotes: "Pre-test warm-up focusing on reverse S-curve.",
  },
  {
    id: "bk-113",
    studentName: "Kidus Fikadu",
    instructorName: "Dawit Tadesse",
    date: "2026-12-14",
    time: "02:30 PM",
    status: "confirmed",
    pickupLocation: "Lebu, Varnero Roundabout",
    lessonNotes: "Roundabout right-of-way and pedestrian crossing awareness.",
  },
  {
    id: "bk-114",
    studentName: "Rahel Demissie",
    instructorName: "Hanna Girma",
    date: "2026-12-04",
    time: "01:00 PM",
    status: "completed",
    pickupLocation: "Bole Atlas, Cape Verde Street",
    lessonNotes: "Mastered parallel parking between two cones.",
  },
  {
    id: "bk-115",
    studentName: "Henok Solomon",
    instructorName: "Bereket Solomon",
    date: "2026-12-03",
    time: "09:00 AM",
    status: "cancelled",
    pickupLocation: "Saris, Abo Junction",
    lessonNotes: "Student called to cancel due to family travel.",
  },
  {
    id: "bk-116",
    studentName: "Mahlet Kassahun",
    instructorName: "Dawit Tadesse",
    date: "2026-12-15",
    time: "10:30 AM",
    status: "confirmed",
    pickupLocation: "Ayat, Zone 2 Roundabout",
    lessonNotes: "Introductory vehicle controls, steering, and starting off.",
  },
  {
    id: "bk-117",
    studentName: "Biniam Negash",
    instructorName: "Hanna Girma",
    date: "2026-12-02",
    time: "03:30 PM",
    status: "completed",
    pickupLocation: "Lideta, Federal High Court",
    lessonNotes: "Completed urban intersection navigation assessment.",
  },
  {
    id: "bk-118",
    studentName: "Sara Abate",
    instructorName: "Bereket Solomon",
    date: "2026-12-15",
    time: "04:00 PM",
    status: "confirmed",
    pickupLocation: "CMC, Sunshine Real Estate Gate",
    lessonNotes: "Hill start on steep incline without rollback.",
  },
  {
    id: "bk-119",
    studentName: "Yared Mengistu",
    instructorName: "Dawit Tadesse",
    date: "2026-12-01",
    time: "11:00 AM",
    status: "completed",
    pickupLocation: "Gurd Shola, Athletics Federation",
    lessonNotes: "Final exam simulation completed with zero major faults.",
  },
  {
    id: "bk-120",
    studentName: "Frehiwot Zewdu",
    instructorName: "Hanna Girma",
    date: "2026-12-16",
    time: "09:00 AM",
    status: "confirmed",
    pickupLocation: "Bisrate Gabriel, Church Square",
    lessonNotes: "Focus on lane changes and defensive driving habits.",
  },
]


function readingBookings(): BookingSummary[] {
    const savedBookings = localStorage.getItem("driving_school_storage");
    if (!savedBookings) {
        localStorage.setItem("driving_school_storage", JSON.stringify(SEED_BOOKINGS));
        return SEED_BOOKINGS;
    }
    return JSON.parse(savedBookings) ;
}



export async function getBookings(
  filters: BookingFilters = {}
): Promise<BookingSummary[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const bookings = readingBookings();

  const filteredBookings =
   filters.status === "all"
    ? bookings
    : bookings.filter((booking) => booking.status === filters.status);



  const searchedBookings =
   filters.search.trim() === ""
      ? filteredBookings
      : filteredBookings.filter((booking) =>
          booking.studentName
            .toLowerCase().includes(filters.search.toLowerCase())
        );

  return searchedBookings;
}

export async function getBookingById(id: string): Promise<Booking> {
  await new Promise((resolve)=> setTimeout(resolve, 500))

  const bookings= readingBookings();
  const foundBooking = bookings.find((item)=> item.id === id );
  return foundBooking as Booking; 

}

export async function cancelBooking(id: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve,500))

  const savedbookings= readingBookings();

  const updatedBookings = savedbookings.map((savedbooking)=>
  savedbooking.id === id
  ? {...savedbooking, status:"cancelled" }
  : savedbooking);
  
  localStorage.setItem("driving_school_storage",
    JSON.stringify(updatedBookings)
  );
}