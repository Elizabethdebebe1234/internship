import type { BookingSummary } from "@/types/bookingStatus";
import { useState } from "react";

export function 
export function searchBookings(bookings: BookingSummary[], 
    search: string): BookingSummary[] {
        return bookings.filter((booking) => 
            booking.studentName.toLowerCase().includes(search.toLowerCase()) 
         
        );

        const [searchTerm, setSearchTerm] = useState("");
        return(
             <input type="text"
                placeholder="Search by student name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        );
}


