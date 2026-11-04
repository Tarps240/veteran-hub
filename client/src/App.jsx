import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import ResidentLayout from "./layouts/ResidentLayout";
import StaffLayout from "./layouts/StaffLayout";

import Dashboard from "./features/resident/Dashboard";
import Cafeteria from "./features/resident/Cafeteria";
import Schedule from "./features/resident/Schedule";
import Notifications from "./features/resident/Notifications";

import ResidentStations from "./features/stations/ResidentStations";
import StaffStations from "./features/stations/StaffStations";
import StaffDashboard from "./features/staff/StaffDashboard";

import ResidentAttendance from "./features/attendance/ResidentAttendance";
import StaffAttendance from "./features/attendance/StaffAttendance";
import ResidentBadge from "./features/credentials/ResidentBadge";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ResidentLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/menu" element={<Cafeteria />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/attendance" element={<ResidentAttendance />} />
          <Route path="/my-badge" element={<ResidentBadge />} />
          <Route 
            path="/stations"
            element={<ResidentStations />}
          />
        </Route>

        <Route path="/staff" element={<StaffLayout />}>
          <Route index element={<StaffDashboard />} />
          <Route path="attendance" element={<StaffAttendance />} />
          <Route
            path="stations"
            element={<StaffStations />}
          />
        </Route>

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}