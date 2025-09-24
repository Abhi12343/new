import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Workspace from './pages/Workspace';
import Kanban from "./pages/Kanban";
import CalendarView from "./pages/CalendarView";

function App() {
  return (
    <Router>
      <Routes>
        {/* Login & Dashboard */}
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Workspace page */}
        <Route path="/workspace" element={<Workspace />} />

        {/* Project-specific pages */}
       <Route path="/workspace/:wid/project/:pid/kanban" element={<Kanban />} />

        <Route path="/workspace/:wid/project/:pid/calendar" element={<CalendarView />} />
      </Routes>
    </Router>
  );
}

export default App;
