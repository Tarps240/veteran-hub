import {
    Bell,
    CalendarDays,
    Clock3,
    ClipboardCheck,
    UtensilsCrossed,
    Megaphone,
  } from "lucide-react";
  
  import {
    meals,
    rollCalls,
    announcements,
  } from "../../data/facility";
  
  function InfoCard({ icon: Icon, title, children }) {
    return (
      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <Icon className="h-6 w-6 text-accent" />
          <h2 className="text-lg font-bold">{title}</h2>
        </div>
        {children}
      </section>
    );
  }
  
  export default function Dashboard() {
    const today = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      timeZone: "America/Phoenix",
    }).format(new Date());
  
    return (
      <main className="mx-auto max-w-5xl px-4 py-6">
        <header className="mb-7">
          <p className="text-sm text-gray-500">{today}</p>
          <h1 className="text-3xl font-bold">
            Welcome to the Veterans Hub for U.S. Vets!
          </h1>
          <p className="mt-2 text-gray-600">
            Daily information, all in one place.
          </p>
          <p className="mt-2 text-sm font-medium text-amber-700">
            Unofficial prototype — demonstration schedules only
          </p>
        </header>
  
        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard icon={UtensilsCrossed} title="Today's Menu">
            <div className="space-y-4">
              {meals.map((meal) => (
                <div
                  key={meal.id}
                  className="border-b border-gray-100 pb-3 last:border-0"
                >
                  <div className="flex justify-between gap-2">
                    <strong>{meal.name}</strong>
                    <span className="text-sm text-gray-500">
                      {meal.time}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-600">
                    {meal.menu.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </InfoCard>
  
          <InfoCard icon={ClipboardCheck} title="Roll Call">
            {rollCalls.map((rollCall) => (
              <div key={rollCall.id} className="space-y-2">
                <h3 className="font-semibold">{rollCall.name}</h3>
                <div className="flex items-center gap-2">
                  <Clock3 size={18} />
                  <span>{rollCall.time}</span>
                </div>
                <p className="text-sm text-gray-500">
                  {rollCall.location}
                </p>
              </div>
            ))}
          </InfoCard>
  
          <InfoCard icon={Megaphone} title="Announcements">
            {announcements.map((item) => (
              <div key={item.id}>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-gray-600">
                  {item.message}
                </p>
              </div>
            ))}
          </InfoCard>
  
          <InfoCard icon={Bell} title="Reminders">
            <p className="text-sm text-gray-600">
              Roll call notification settings will appear here.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <CalendarDays size={18} />
              <span>Appointment reminders coming later</span>
            </div>
          </InfoCard>
        </div>
      </main>
    );
  }