import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import Sidebar from "../components/Sidebar";
import ChatPanel from "../components/ChatPanel";

const Kanban = () => {
  const { wid, pid } = useParams(); // ✅ receives both workspace + project ids
  const navigate = useNavigate();

  // Sample columns - later you can fetch from backend based on pid
  const [columns, setColumns] = useState({
    todo: [
      {
        id: "1",
        title: "Design login UI",
        assignee: "Alice",
        due: "2025-06-20",
        priority: "High",
        description: "Design the login page using Tailwind CSS.",
      },
    ],
    inprogress: [
      {
        id: "2",
        title: "Backend setup",
        assignee: "Bob",
        due: "2025-06-22",
        priority: "Medium",
        description: "Initialize Node.js backend with Express.",
      },
    ],
    done: [
      {
        id: "3",
        title: "Project planning",
        assignee: "Charlie",
        due: "2025-06-15",
        priority: "Low",
        description: "Completed project planning and roadmap.",
      },
    ],
  });

  const [selectedTask, setSelectedTask] = useState(null);

  // Drag-and-drop handler
  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const sourceCol = [...columns[source.droppableId]];
    const destCol = [...columns[destination.droppableId]];
    const [movedTask] = sourceCol.splice(source.index, 1);

    if (source.droppableId === destination.droppableId) {
      // reorder inside same column
      sourceCol.splice(destination.index, 0, movedTask);
      setColumns({ ...columns, [source.droppableId]: sourceCol });
    } else {
      // move to different column
      destCol.splice(destination.index, 0, movedTask);
      setColumns({
        ...columns,
        [source.droppableId]: sourceCol,
        [destination.droppableId]: destCol,
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-1">
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              Kanban Board – Project #{pid}
            </h1>
            <button
              onClick={() => navigate(`/workspace/${wid}/project/${pid}/calendar`)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              📅 Calendar View
            </button>
          </div>

          {/* Kanban Columns */}
          <DragDropContext onDragEnd={onDragEnd}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {["todo", "inprogress", "done"].map((status) => (
                <Droppable droppableId={status} key={status}>
                  {(provided) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className="bg-white rounded-lg shadow p-4 min-h-[300px]"
                    >
                      <h2 className="text-lg font-semibold mb-3 capitalize">
                        {status === "todo"
                          ? "To Do"
                          : status === "inprogress"
                          ? "In Progress"
                          : "Done"}
                      </h2>
                      <div className="space-y-3">
                        {columns[status].map((task, index) => (
                          <Draggable key={task.id} draggableId={task.id} index={index}>
                            {(provided) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className="border rounded p-3 shadow-sm hover:shadow-md cursor-pointer bg-white"
                                onClick={() => setSelectedTask(task)}
                              >
                                <h3 className="font-medium text-gray-800">
                                  {task.title}
                                </h3>
                                <div className="text-xs text-gray-500 mt-1">
                                  Assigned to: {task.assignee}
                                  <br />
                                  Due: {task.due}
                                  <br />
                                  Priority:{" "}
                                  <span
                                    className={`font-semibold ${
                                      task.priority === "High"
                                        ? "text-red-500"
                                        : task.priority === "Medium"
                                        ? "text-yellow-500"
                                        : "text-green-500"
                                    }`}
                                  >
                                    {task.priority}
                                  </span>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    </div>
                  )}
                </Droppable>
              ))}
            </div>
          </DragDropContext>
        </main>

        {/* Right-side chat */}
        <ChatPanel />
      </div>

      {/* Task Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">{selectedTask.title}</h2>
            <p className="text-sm text-gray-600 mb-2">
              Assigned to: {selectedTask.assignee}
            </p>
            <p className="text-sm text-gray-600 mb-2">Due: {selectedTask.due}</p>
            <p className="text-sm text-gray-600 mb-2">
              Priority:{" "}
              <span
                className={`font-semibold ${
                  selectedTask.priority === "High"
                    ? "text-red-500"
                    : selectedTask.priority === "Medium"
                    ? "text-yellow-500"
                    : "text-green-500"
                }`}
              >
                {selectedTask.priority}
              </span>
            </p>
            <p className="text-gray-700">{selectedTask.description}</p>
            <div className="flex justify-end mt-4">
              <button
                onClick={() => setSelectedTask(null)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Kanban;
