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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ResidentLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/menu" element={<Cafeteria />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route 
            path="/stations"
            element={<ResidentStations />}
          />
        </Route>

        <Route path="/staff" element={<StaffLayout />}>
          <Route index element={<StaffDashboard />} />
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