import { useState } from "react";
import { ChevronLeft, ChevronRight, UtensilsCrossed } from "lucide-react";
import { weeklyMenu } from "../../data/weeklyMenu";

const dayNames = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"  
];

function getArizonaDay() {
  const name = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "America/Phoenix",
  }).format(new Date());
  
  return dayNames.indexOf(name);
}

const mealLabels = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "dinner", label: "Dinner" },  
];

export default function Cafeteria() {
  const [selectedDay, setSelectedDay] = useState(getArizonaDay);
  const menu = weeklyMenu[selectedDay];
  
  const changeDay = (direction) => {
    setSelectedDay((current) => (current + direction + 7) % 7);
  };

  return (
    <main className="mx-auto max-w-5x1 px-4 py-6">
      <h1 className="text-3x1 font-bold">Cafeteria Menu</h1>
      <p className="mt-2 text-gray-600">
        View breakfast, lunch, and dinner for the day.
      </p>  

      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
        This is a Demo menu only, Confirm actual meals with the cafeteria until we have accurate data.
      </p>

      <div className="mt-6 flex items-center justify-between rounded-2x1 bg-white p-4 shadow-sm">
        <button
          type="button"
          onClick={() => changeDay(-1)}
          aria-label="Previous day"
          className="rounded-lg p-3 hover:bg-gray-100"
        >
          <ChevronLeft />  
        </button>

        <div className="text-center">
          <h2 className="text-xl font-bold">{menu.day}</h2>
          {selectedDay === getArizonaDay() && (
            <span className="text-sm text-gray-500">Today</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => changeDay(1)}
          aria-label="Next day"
          className="rounded-lg p-3 hover:bg-gray-100"
        >
          <ChevronRight />  
        </button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {mealLabels.map(({ key, label }) => (
          <section
            key={key}
            className="rounded-2x1 bg-white p-6 shadow-sm"
        >
            <div className="mb-4 flex items-center gap-3">
              <UtensilsCrossed className="text-accent" />
              <h3 className="text-xl font-bold">{label}</h3>  
            </div>
            <p className="text-gray-700">{menu[key]}</p>
        </section>  
        ))}
      </div>
    </main>
  );
}