import {getStoredBookings} from "./api/bookingsApi"
import { useQuery } from "@tanstack/react-query";
import Dashboard from  "./dashcomponent/Dashboard"

function App() {

  const{
    data: bookings=[],
    isLoading,
    isError,
    error
 }= useQuery({
  queryKey:["bookings"],
  queryFn:getStoredBookings
 });
 if (isLoading)
  return <h2>loading...</h2>
if (isError)
  return<h2>{error.message}</h2>

return (
  <div>
  <h1 >Driving School Dashboard</h1>
  <Dashboard bookings={bookings}/>
  </div>
  )
}

export default App