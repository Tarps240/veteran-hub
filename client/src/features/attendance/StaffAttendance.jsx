

import { useEffect, useState } from "react";
import { Users, UserCheck, UserRoundX } from "lucide-react";

import {
  getAttendanceData,
  getResidentStatus,
  subscribeToAttendance,  
} from "../../services/attendanceStore";

export default function StaffAttendance() {
    const [data, setData] = useState(getAttendanceData);
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");

    useEffect(() => {
      return subscribeToAttendance(() => {
        setData(getAttendanceData());
      });  
    }, []);

    const residents = data.residents.map((resident) => ({
      ...resident,
      status: getResidentStatus(data, resident.id),  
    }));

    const checkedIn = residents.filter(
        (r) => r.status === "in"
    ).length;

    const checkedOut = residents.filter(
      (r) => r.status === "out"   
    ).length;

    const filtered = residents.filter((resident) => {
      const matchesFilter =
        filter === "all" || resident.status === filter;
        
      const matchesSearch = resident.name
        .toLowerCase()
        .includes(search.toLowerCase());
        
      return matchesFilter && matchesSearch;
    });

    return (
      <main className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="text-3xl font-bold">
            Resident Attendance
        </h1>

        <p className="mt-2 text-gray-600">
          View resident-reported check-in and check-out status.    
        </p> 

        <p className="mt-2 text-sm font-semibold text-amber-700">
            DEMO - Dummy Data. Not verified occupancy or residents.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Summary title="Residents" value={residents.length} icon={Users} />
          <Summary title="Checked In" value={checkedIn} icon={UserCheck} />
          <Summary title="Checked Out" value={checkedOut} icon={UserRoundX} />
        </div>

        <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap gap-2">
            {["all", "in", "out"].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`rounded-lg px-4 py-2 text-sm ${
                  filter === option
                    ? "bg-navy text-white"
                    : "bg-gray-100 text-gray-700"  
                }`}  
              >
                {option === "all"
                  ? "All"
                  : option === "in"
                    ? "Checked In"
                    : "Checked Out"}
              </button>
            ))}  
          </div>  

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search residents..."
            className="mb-4 w-full rounded-lg border border-gray-300 p-3"
          />

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="p-3">Resident</th>
                  <th className="p-3">Room</th> 
                  <th className="p-3">Status</th>     
                </tr>  
              </thead> 
              <tbody>
                {filtered.map((resident) => (
                  <tr key={resident.id} className="border-b">
                    <td className="p-3 font-medium">{resident.name}</td>
                    <td className="p-3">{resident.room}</td>
                    <td className="p-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          resident.status === "in"
                            ? "bg-green-100 text-green-800"
                            : "bg-amber-100 text-amber-800"  
                        }`}  
                      >
                        {resident.status === "in"
                          ? "in"
                          : resident.status === "out"
                            ? "Out"
                            : "Unknown"}
                      </span>
                    </td>
                  </tr>  
                ))}  
              </tbody>   
            </table> 

            {filtered.length === 0 && (
              <p className="p-4 text-center text-gray-500">
                No Matching Residents.
              </p>  
            )}
          </div>
        </section>
      </main>
    );
}

function Summary({ title, value, icon: Icon}) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <Icon size={24} className="mb-2 text-accent" />
      <p className="text-xs text-gray-500">{title}</p>
      <p className="text-2xl font-bold">{value}</p>  
    </div>
  );  
}