import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import ChatPanel from "../components/ChatPanel";

export default function CalendarView() {
  const { wid, pid } = useParams();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-1">
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              📅 Calendar – Project #{pid}
            </h1>
            <button
              onClick={() => navigate(`/workspace/${wid}/project/${pid}/kanban`)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              📋 Back to Kanban
            </button>
          </div>

          {/* Dummy calendar layout for now */}
          <div className="grid grid-cols-7 gap-2 bg-white rounded-lg shadow p-4">
            {Array.from({ length: 28 }, (_, i) => (
              <div
                key={i}
                className="border p-4 h-24 flex items-center justify-center text-gray-600 hover:bg-blue-50 cursor-pointer"
              >
                {i + 1}
              </div>
            ))}
          </div>
        </main>
        <ChatPanel />
      </div>
    </div>
  );
}
