import { useEffect, useState } from "react";
import { CalendarCheck, Bell } from "lucide-react";

import {
  currentDemoResidentId,
  reminderOptions,  
} from "../../data/demoStations";


import {
  getStationData,
  saveStationData,
  subscribeToStations,  
} from "../../services/stationStore";

function getTodayInPrescott() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Phoenix",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());  
}

export default function ResidentStations() {
  const [data, setData] = useState(getStationData);
  const [selectedDate, setSelectedDate] = useState(getTodayInPrescott);
  
  useEffect(() => {
    return subscribeToStations(() => {
      setData(getStationData());  
    });
  }, []);

  const assignments = data.assignments
    .filter(
        (assignment) =>
            assignment.residentId === currentDemoResidentId &&
            assignment.date === selectedDate
    )
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  function updateReminder(assignmentId, minutes) {
    const updated = {
      ...data,
      reminders: {
        ...data.reminders,
        [`${currentDemoResidentId}:${assignmentId}`]: minutes,
      },  
    };

    saveStationData(updated);
    setData(updated);
  }  

  return (
    <main className="mx-auto max-w-5xl px-4 py-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">
         My Therapeutic Stations     
        </h1>
        <p className="mt-2 text-gray-600">
         View your assigned duties and reminder preferences.    
        </p>  
        <p className="mt-2 text-sm font-medium text-amber-700">
         DEMO - Showing assignments for Scott Lewis.   
        </p>
      </header>  

      <div className="mb-6 max-w-sm">
        <label
          htmlFor="station-date"
          className="mb-2 block font-medium"
        >
          Select Date    
        </label> 
        <input
          id="station-date"
          type="date"
          value={selectedDate}
          onChange={(event) => 
            setSelectedDate(event.target.value)
          }  
          className="w-full rounded-lg border border-gray-300 bg-white p-3"
        />  
      </div>

      {assignments.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <CalendarCheck
            size={40}
            className="mx-auto mb-3 text-gray-400"
          />
          <h2 className="text-xl font-bold">
            No Stations Assigned  
          </h2>  
          <p className="mt-2 text-gray-600">
            You have no assigned duties for this date.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {assignments.map((assignment) => {
            const station = data.stations.find(
              (item) => item.id === assignment.stationId  
            );

            const reminderKey = 
              `${currentDemoResidentId}:${assignment.id}`;

            const reminder = 
              data.reminders[reminderKey] || "none";
              
            return (
              <section
                key={assignment.id}
                className="rounded-2xl bg-white p-5 shadow-sm"
              >
                <h2 className="text-xl font-bold">
                  {station?.name || "Unknown Station"}
                </h2>

                <p className="mt-2 text-gray-600">
                  {assignment.startTime} - {assignment.endTime}
                </p>

                <p className="mt-1 text-gray-600">
                  Location: {station?.location || "Not specified"}
                </p>

                <div className="mt-5">
                  <label
                    htmlFor={`reminder-${assignment.id}`}
                    ClassName="mb-2 flex items-center gap-2 font-medium"
                  >
                    <Bell size={18} />
                    Reminder Preference
                  </label>

                  <select
                    id={`reminder-${assignment.id}`}
                    value={reminder}
                    onChange={(event) => 
                      updateReminder(
                        assignment.id,
                        event.target.value 
                      )
                    }
                    className="w-full rounded-lg border border-gray-300 p-3"
                  >
                    <option value="none">No reminder</option>
                    {reminderOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </section>  
            );
          })}  
        </div>
      )}  

      <p className="mt-6 text-sm text-gray-500">
        Reminder selections are saved on this device,
        Actual push notifications are going to be implemented in future updates.
      </p>
    </main>
  );
}