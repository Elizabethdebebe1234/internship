import Dashboard from "@/components/custom/Dashboard";
import { Toaster } from "@/components/ui/sonner";


import { Car } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50/60 py-10 px-4 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Car className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold">Driving School Dashboard</h1>
        </div>

        <Dashboard />
       <Toaster position="top-right" />

        
      </div>
    </div>
  );
}
