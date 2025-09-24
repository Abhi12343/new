// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  // Fake user (since no backend yet)
  const [currentUser, setCurrentUser] = useState({
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "+1-555-0123",
    avatar: "https://i.pravatar.cc/150?u=john",
  });

  // Fake workspaces
  const [workspaces, setWorkspaces] = useState([
    {
      _id: "1",
      name: "Development Workspace",
      description: "Manage your tasks and workflows",
      icon: "💻",
      team: [
        { name: "Alice", avatar: "https://i.pravatar.cc/150?img=1" },
        { name: "Bob", avatar: "https://i.pravatar.cc/150?img=2" },
      ],
      projects: ["Website Redesign", "API Setup"],
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newWorkspace, setNewWorkspace] = useState({
    name: "",
    description: "",
    icon: "💻",
    team: [{ name: "", avatar: "" }],
    projects: [""],
  });

  const handleCreate = () => {
    if (newWorkspace.name.trim()) {
      const newWs = {
        ...newWorkspace,
        _id: Date.now().toString(),
      };
      setWorkspaces([...workspaces, newWs]);
      setNewWorkspace({
        name: "",
        description: "",
        icon: "💻",
        team: [{ name: "", avatar: "" }],
        projects: [""],
      });
      setShowModal(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#f4f6f8] text-gray-800">
      <Sidebar currentUser={currentUser} />

      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Your Workspaces</h1>
            <p className="text-gray-600">Welcome back, {currentUser.name}!</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            + Create Workspace
          </button>
        </div>

        {/* Workspaces Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workspaces.map((ws) => (
            <div
              key={ws._id}
              onClick={() => navigate("/workspace")}
              className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{ws.icon}</span>
                <h2 className="text-lg font-semibold text-blue-600">
                  {ws.name}
                </h2>
              </div>
              <p className="text-sm text-gray-500 mb-2">{ws.description}</p>

              {/* Team */}
              <div className="flex -space-x-2 mt-2">
                {ws.team.map((member, idx) => (
                  <img
                    key={idx}
                    src={member.avatar}
                    alt={member.name}
                    title={member.name}
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                ))}
              </div>

              {/* Project count */}
              <p className="mt-3 text-xs text-gray-500">
                {ws.projects.length} Projects
              </p>
            </div>
          ))}
        </div>

       {/* Modal */}
{showModal && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-md w-[90%] max-w-lg shadow-lg overflow-y-auto max-h-[90vh]">
      <h3 className="text-xl font-semibold mb-4">Create New Workspace</h3>

      {/* Name */}
      <input
        type="text"
        placeholder="Workspace Name *"
        value={newWorkspace.name}
        onChange={(e) =>
          setNewWorkspace({ ...newWorkspace, name: e.target.value })
        }
        className="w-full border px-3 py-2 mb-3 rounded"
      />

      {/* Description */}
      <textarea
        placeholder="Description"
        value={newWorkspace.description}
        onChange={(e) =>
          setNewWorkspace({
            ...newWorkspace,
            description: e.target.value,
          })
        }
        className="w-full border px-3 py-2 mb-3 rounded"
      />

      {/* Icon */}
      <select
        value={newWorkspace.icon}
        onChange={(e) =>
          setNewWorkspace({ ...newWorkspace, icon: e.target.value })
        }
        className="w-full border px-3 py-2 mb-4 rounded"
      >
        <option value="💻">💻 Development</option>
        <option value="📊">📊 Analytics</option>
        <option value="🎨">🎨 Design</option>
        <option value="📝">📝 Writing</option>
        <option value="⚙️">⚙️ Engineering</option>
      </select>

      {/* Team Members */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Team Members</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {newWorkspace.members?.map((member, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center gap-2"
            >
              {member}
              <button
                type="button"
                className="text-xs text-red-600"
                onClick={() =>
                  setNewWorkspace({
                    ...newWorkspace,
                    members: newWorkspace.members.filter((_, i) => i !== index),
                  })
                }
              >
                ✕
              </button>
            </span>
          ))}
        </div>

        {/* Add Member Input */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter member name or email"
            value={newWorkspace.newMember || ""}
            onChange={(e) =>
              setNewWorkspace({ ...newWorkspace, newMember: e.target.value })
            }
            className="flex-1 border px-3 py-2 rounded"
          />
          <button
            type="button"
            onClick={() => {
              if (newWorkspace.newMember?.trim()) {
                setNewWorkspace({
                  ...newWorkspace,
                  members: [...(newWorkspace.members || []), newWorkspace.newMember.trim()],
                  newMember: "",
                });
              }
            }}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Add
          </button>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-2">
        <button
          onClick={() => setShowModal(false)}
          className="px-4 py-2 border rounded hover:bg-gray-100"
        >
          Cancel
        </button>
        <button
          onClick={handleCreate}
          disabled={newWorkspace.name.trim() === ""}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          Create
        </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
