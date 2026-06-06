import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Devices from "../pages/Devices";
import Alerts from "../pages/Alerts";
import Topology from "../pages/Topology";

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/dashboard" />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/devices"
        element={<Devices />}
      />

      <Route
        path="/alerts"
        element={<Alerts />}
      />

      <Route
        path="/topology"
        element={<Topology />}
      />
    </Routes>
  );
}