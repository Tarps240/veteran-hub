import { useState } from "react";
import { BellRing } from "lucide-react";

export default function Notifications() {
  const [enabled, setEnabled] = useState(() => {
    return localStorage.getItem("rollCallEnabled") === "true";
  });
  
  const [reminder, setReminder] = useState(() => {
    return localStorage.getItem("rollCallReminder") || "15";
  });

  const savePreferences = () => {
    localStorage.setItem("rollCallEnabled", String(enabled));
    localStorage.setItem("rollCallReminder", reminder);
    alert("Reminder preferences saved. Push notifications coming soon.")
  };

  return (
    <main className="mx-auto max-w-5x1 px-4 py-6">
      <h1 className="text-3x1 font-bold">Notifications</h1>
      <p className="mt-2 text-gray-600">
        Customize your roll call reminders.  
      </p>  

      <section className="mt-6 max-w-xl rounded-2x1 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
            <BellRing className="text-accent" />
            <h2 className="text-xl font-bold">Roll Call Reminders</h2>
        </div>

        <label className="flex items-center justify-between gap-4">
          <span className="font-medium">Enable Reminders</span>
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="h-6 w-6 accent-navy"
          />
        </label>

        <div className="mt-6">
          <label htmlFor="reminder" className="block font-medium">
            Remind me before roll call  
          </label>  

          <select
            id="reminder"
            value={reminder}
            onChange={(e) => setReminder(e.target.value)}
            disabled={!enabled}
            className="mt-2 w-full rounded-lg border border-gray-300 p-3 disabled:opacity-50"
          >
            <option value="5">5 minutes before</option>
            <option value="10">10 minutes before</option>
            <option value="15">15 minutes before</option>
            <option value="30">30 minutes before</option>
            </select>
        </div>

        <button
          type="button"
          onClick={savePreferences}
          className="mt-6 w-full rounded-xl bg-navy px-5 py-3 font-semibold text-white hover:bg-navy-light"
          >
            Save Preferences
          </button>

          <p className="mt-4 text-sm text-gray-500">
            Preferences are saved on this device. Push notifications will be implemented in a future update.
          </p>
      </section>
    </main>
  );
}