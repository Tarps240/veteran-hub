import { Clock3, MapPin, ClipboardCheck } from "lucide-react";
import { rollCalls, meals } from "../../data/facility";

export default function Schedule() {
  return (
    <main className="mx-auto max-w-5x1 px-4 py-6">
      <h1 className="text-3x1 font-bold">Daily Schedule</h1>
      <p className="mt-2 text-gray-600">
        Meal times and roll call information.  
      </p> 

      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
        Sample times only. Confirm all schedules with facility staff.
      </p>

      <section className="mt-6 rounded-2x1 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <ClipboardCheck className="text-accent" />
          <h2 className="text-xl font-bold">Roll Call</h2>  
        </div>

        <div className="space-y-4">
          {rollCalls.map((rollCall) => (
            <div key={rollCall.id} className="rounded-xl bg-background p-4">
              <h3 className="font-semibold">{rollCall.name}</h3>
              <p className="mt-2 flex items-center gap-2">
                <Clock3 size={18} /> {rollCall.time}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                <MapPin size={18} /> {rollCall.location}
              </p>
            </div>
          ))}  
        </div>
      </section>

      <section className="mt-5 rounded-2x1 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-xl font-bold">Meal Times</h2>

        <div className="divide-y divide-gray-100">
          {meals.map((meal) => (
            <div key={meal.id} className="flex justify-between py-4">
              <span className="font-medium">{meal.name}</span>
              <span className="text-gray-600">{meal.time}</span>
            </div>
          ))}  
        </div>
      </section>
    </main>
  );  
}