import type {booking} from "../types/bookings"
import {BookingTable}from "../dashcomponent/BookingTable"

interface Dashboardprops{
    bookings:booking[]
}

function Dashboard({bookings}:Dashboardprops) {
  return (
   <BookingTable  bookings={bookings}
   />
  )
}

export default Dashboard