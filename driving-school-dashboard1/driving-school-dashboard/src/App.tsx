
import { useQuery } from "@tanstack/react-query";

import { getBookings } from "@/api/bookingsApi";
import Dashboard from "@/dashboard-components/Dashboard";

function App() {
  const {
    data: bookings = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["bookings"],
    queryFn: getBookings,
  });

  if (isLoading) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10">
        <p className="text-center text-base font-medium text-slate-600">
          Loading bookings...
        </p>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10">
        <p className="text-center font-medium text-red-600">
          Error loading bookings: {error.message}
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto w-full max-w-[1400px]">
        <h1 className="mb-7 flex items-center gap-3 text-[28px] font-bold text-slate-900">
          🚘 Driving School Bookings
        </h1>

        <Dashboard bookings={bookings} />
      </div>
    </main>
  );
}

export default App;
