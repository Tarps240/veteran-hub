import { useEffect, useState } from "react";
import { LogIn, LogOut, Clock } from "lucide-react";

import {
  DEMO_RESIDENT_ID,
  getAttendanceData,
  getResidentStatus,
  updateAttendance,
  subscribeToAttendance,  
} from "../../services/attendanceStore";

export default function ResidentAttendance() {
    const [data, setData] = useState(getAttendanceData);

    useEffect(() => {
        return subscribeToAttendance(() => {
          setData(getAttendanceData());  
        });
    }, []);

    const resident = data.residents.find(
      (r) => r.id === DEMO_RESIDENT_ID  
    );

    const status = getResidentStatus(data, DEMO_RESIDENT_ID);

    const history = data.events
      .filter((event) => event.residentId === DEMO_RESIDENT_ID)
      .slice()
      .reverse()
      .slice(0, 8);
      
    function changeStatus(nextStatus) {
      updateAttendance(DEMO_RESIDENT_ID, nextStatus);
    }

    return (
      <main className="mx-auto max-w-5xl px-4 py-6">
        <h1 className="text-3xl font-bold"> Facility Check-In/Out</h1>

        <p className="mt-2 text-gray-600">
            Record your departure or return.
        </p>

        <p className="mt-2 text-sm font-semibold text-amber-700">
            DEMO - {resident?.name}. Status is self-reported.
        </p>

        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="text-center">
            <p className="text-sm text-gray-500">
             Your Current Status    
            </p>

            <p className={`mt-2 text-3xl font-bold ${
                 status === "in"
                 ? "text-green-700"
                 : "text-amber-700"
            }`}
        >
            {status === "in"
              ? "Checked In"
              : status === "out"
                ? "Checked Out"
                : "Unknown"}
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={status === "out"}
          onClick={() => changeStatus("out")}
          className="flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-4 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <LogOut size={20} />
          Check Out    
        </button>  

        <button
          type="button"
          disabled={status === "in"}
          onClick={() => changeStatus("in")}
          className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-4 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <LogIn size={20} />
          Check In  
        </button>
      </div>
    </section>

    <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="flex items-center gap-2 text-xl font-bold">
        <Clock size={22} />
        Recent Activity  
      </h2>  

      <div className="mt-4 space-y-3">
        {history.map((event) => (
          <div
            key={event.id}
            className="flex items-center justify-between gap-3 border-b pb-3"
          >
            <span className="font-medium">
              {event.status === "in"
                ? "Checked In"
                : "Checked Out"}    
            </span>  

            <span className="text-sm text-gray-500">
              {event.timestamp
                ? new Date(event.timestamp).toLocaleString(
                    "en-US",
                    { timeZone: "America/Phoenix" }
                )
            : "Initial demo status"}  
            </span>
         </div>
        ))}
      </div>
    </section>
  </main>  
    )
}