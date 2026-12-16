import type {booking} from "../types/bookings.ts"

const bookings: booking[]=
[
    {
    id: "001",
    studentName: "Abebe Kebede",
    instructor: "Dawit",
    date: "2026-12-15",
    time: "08:00 AM",
    status: "confirmed"
  },
  {
    id: "002",
    studentName: "Merha Alemu",
    instructor: "Samuel",
    date: "2026-12-15",
    time: "09:00 AM",
    status: "confirmed"
  },
  {
    id: "003",
    studentName: "Hana Tesfaye",
    instructor: "Dawit",
    date: "2026-12-15",
    time: "10:00 AM",
    status: "completed"
  },
  {
    id: "004",
    studentName: "Yonas Bekele",
    instructor: "Mekdes",
    date: "2026-12-15",
    time: "11:00 AM",
    status: "confirmed"
  },
  {
    id: "005",
    studentName: "Selamawit Girma",
    instructor: "Samuel",
    date: "2026-12-15",
    time: "01:00 PM",
    status: "cancelled"
  },
  {
    id: "006",
    studentName: "Dawit Tadesse",
    instructor: "Mekdes",
    date: "2026-12-16",
    time: "08:00 AM",
    status: "confirmed"
  },
  {
    id: "007",
    studentName: "Rahel Worku",
    instructor: "Dawit",
    date: "2026-12-16",
    time: "09:00 AM",
    status: "completed"
  },
  {
    id: "008",
    studentName: "Bereket Abebe",
    instructor: "Samuel",
    date: "2026-12-16",
    time: "10:00 AM",
    status: "confirmed"
  },
  {
    id: "009",
    studentName: "Mimi Solomon",
    instructor: "Mekdes",
    date: "2026-12-16",
    time: "11:00 AM",
    status: "cancelled"
  },
  {
    id: "010",
    studentName: "Henok Daniel",
    instructor: "Dawit",
    date: "2026-12-16",
    time: "02:00 PM",
    status: "confirmed"
  },
  {
    id: "011",
    studentName: "Tigist Fikru",
    instructor: "Samuel",
    date: "2026-12-17",
    time: "08:00 AM",
    status: "completed"
  },
  {
    id: "012",
    studentName: "Robel Assefa",
    instructor: "Mekdes",
    date: "2026-12-17",
    time: "09:00 AM",
    status: "confirmed"
  },
  {
    id: "013",
    studentName: "Eden Getachew",
    instructor: "Dawit",
    date: "2026-12-17",
    time: "10:00 AM",
    status: "confirmed"
  },
  {
    id: "014",
    studentName: "Nahom Girma",
    instructor: "Samuel",
    date: "2026-12-17",
    time: "11:00 AM",
    status: "cancelled"
  },
  {
    id: "015",
    studentName: "Liya Mekonnen",
    instructor: "Mekdes",
    date: "2026-12-17",
    time: "01:00 PM",
    status: "completed"
  },
  {
    id: "016",
    studentName: "Biruk Haile",
    instructor: "Dawit",
    date: "2026-12-18",
    time: "08:00 AM",
    status: "confirmed"
  },
  {
    id: "017",
    studentName: "Saron Elias",
    instructor: "Samuel",
    date: "2026-12-18",
    time: "09:00 AM",
    status: "confirmed"
  },
  {
    id: "018",
    studentName: "Fasil Mulu",
    instructor: "Mekdes",
    date: "2026-12-18",
    time: "10:00 AM",
    status: "completed"
  },
  {
    id: "019",
    studentName: "Martha Yohannes",
    instructor: "Dawit",
    date: "2026-12-18",
    time: "11:00 AM",
    status: "confirmed"
  },
  {
    id: "020",
    studentName: "Samuel Bekele",
    instructor: "Samuel",
    date: "2026-12-18",
    time: "02:00 PM",
    status: "cancelled"
  }
]

function delay(ms:number):Promise<void>{
    return new Promise((resolve)=>setTimeout(resolve, ms))
}
const Storage="driving school bookings"
 function savebookings(booksToSave: booking[]):void{
 localStorage.setItem(Storage, JSON.stringify(booksToSave))
 }

 export async function getStoredBookings():Promise<booking[]>{
   await delay(500);
 const savedBookings=localStorage.getItem(Storage);

 if(!savedBookings){
    savebookings(bookings)
    return bookings
 }
 return JSON.parse(savedBookings) as booking[]

 }