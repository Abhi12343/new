import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const initialMembers = [
  { id: 1, name: "James Jamis", avatar: "https://i.pravatar.cc/150?u=james" },
  { id: 2, name: "Searl Plig", avatar: "https://i.pravatar.cc/150?u=searl" },
  { id: 3, name: "Jamie River", avatar: "https://i.pravatar.cc/150?u=jamie" },
  { id: 4, name: "Jamie Raver", avatar: "https://i.pravatar.cc/150?u=raver" },
];

const initialProjects = [
  { id: 1, title: "Website Redesign" },
  { id: 2, title: "API Integration" },
];

export default function Workspace() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design Landing Page", status: "open" },
    { id: 2, title: "Create Login", status: "completed" },
    { id: 3, title: "Set up API", status: "open" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", status: "open" });
  const navigate = useNavigate();

  const openTasks = tasks.filter((task) => task.status === "open").length;
  const completedTasks = tasks.filter((task) => task.status === "completed").length;

  const handleCreateTask = (e) => {
    e.preventDefault();
    const id = tasks.length + 1;
    setTasks([...tasks, { ...newTask, id }]);
    setNewTask({ title: "", status: "open" });
    setShowModal(false);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8 w-full bg-gray-50">
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-6">
          <h1 className="text-2xl font-bold mb-6">Workspace: Development Team</h1>

          {/* Project Section */}
<section className="mb-8">
  <div className="flex justify-between items-center mb-2">
    <h2 className="text-xl font-semibold">Projects</h2>
  </div>
  <ul className="space-y-2">
    {initialProjects.map((project) => (
      <li
        key={project.id}
        // ✅ Pass both workspaceId and projectId in URL
        onClick={() => navigate(`/workspace/1/project/${project.id}/kanban`)}
        className="cursor-pointer p-3 bg-gray-100 hover:bg-blue-100 rounded transition"
      >
        {project.title}
      </li>
    ))}
  </ul>
</section>


          {/* Member Section */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-2">
              Team Members ({initialMembers.length})
            </h2>
            <div className="flex flex-wrap gap-6 mt-3">
              {initialMembers.map((member) => (
                <div key={member.id} className="text-center">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-16 h-16 rounded-full mx-auto border-2 border-gray-300"
                  />
                  <p className="text-sm mt-1 font-medium">{member.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Task Stats */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-2">Task Stats</h2>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="bg-blue-100 p-4 rounded text-center">
                <p className="text-blue-600 font-bold">Open Tasks</p>
                <p>{openTasks}</p>
              </div>
              <div className="bg-green-100 p-4 rounded text-center">
                <p className="text-green-600 font-bold">Completed</p>
                <p>{completedTasks}</p>
              </div>
              <div className="bg-gray-200 p-4 rounded text-center">
                <p className="text-gray-700 font-bold">Total Tasks</p>
                <p>{tasks.length}</p>
              </div>
            </div>
          </section>

          {/* Task Section */}
          <section className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl font-semibold">Tasks</h2>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                onClick={() => setShowModal(true)}
              >
                + Add Task
              </button>
            </div>

            <ul className="space-y-2">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="p-3 bg-gray-100 rounded hover:bg-gray-200"
                >
                  {task.title}
                  <span className="ml-2 text-sm text-gray-500">({task.status})</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Task Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-96">
              <h2 className="text-lg font-bold mb-4">Create Task</h2>
              <form onSubmit={handleCreateTask} className="space-y-4">
                <input
                  type="text"
                  placeholder="Task title"
                  value={newTask.title}
                  onChange={(e) =>
                    setNewTask((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full px-3 py-2 border rounded"
                  required
                />
                <select
                  value={newTask.status}
                  onChange={(e) =>
                    setNewTask((prev) => ({ ...prev, status: e.target.value }))
                  }
                  className="w-full px-3 py-2 border rounded"
                >
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
