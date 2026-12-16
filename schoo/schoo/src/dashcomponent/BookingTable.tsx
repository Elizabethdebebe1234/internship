import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type {booking} from "../types/bookings";
interface BookingTableprops{
    bookings: booking[]
    
}
export function BookingTable({bookings}:BookingTableprops) {
  return (
    
   <div>
    
  
<Table>
      <TableHeader>
        <TableRow>
          <TableHead>Student</TableHead>
          <TableHead>Instructor</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Time</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
{bookings.map((booking)=>(
  <TableRow key={booking.id}>
            <TableCell>{booking.studentName}</TableCell>
            <TableCell>{booking.instructor}</TableCell>
            <TableCell>{booking.date}</TableCell>
            <TableCell>{booking.time}</TableCell>
            <TableCell>{booking.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>


   </div>
  )
}

