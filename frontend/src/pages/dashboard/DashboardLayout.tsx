import { useEffect, useState } from "react";
import Header from "../../components/layout/Header";
import Sidebar from "../../components/layout/Sidebar";

import {
  getAssignedTasks,
  getCreatedTasks,
  getOverdueTasks,
  updateTask,
} from "../../api/taskApi";

import type { Task } from "../../api/taskApi";
// import type { TaskAssignedPayload } from "../../types/socket";

//  SOCKET
import { getSocket } from "../../socket";

import "./DashboardLayout.css";

type ActiveTab = "assigned" | "created" | "overdue";

const DashboardLayout = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>("assigned");

  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [sortByDueDate, setSortByDueDate] = useState<"asc" | "desc">("asc");
  const [loading, setLoading] = useState(false);

  /* =========================
     LOAD TASKS
  ========================= */

  const loadTasks = async () => {
    setLoading(true);
    try {
      let data: Task[] = [];

      if (activeTab === "assigned") data = await getAssignedTasks();
      if (activeTab === "created") data = await getCreatedTasks();
      if (activeTab === "overdue") data = await getOverdueTasks();

      setTasks(data);
    } catch {
      alert("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [activeTab]);

  /* =========================
      SOCKET
  ========================= */

  useEffect(() => {
  const socket = getSocket();
  if (!socket) return;

  socket.on("task:updated", loadTasks);
  socket.on("task:assigned", (data) => {
    alert(`🔔 New task assigned: ${data.title}`);
  });

  return () => {
    socket.off("task:updated");
    socket.off("task:assigned");
  };
}, []);

  /* =========================
     FILTERING & SORTING
  ========================= */

  const visibleTasks = tasks
    .filter((task) =>
      filterStatus ? task.status === filterStatus : true
    )
    .filter((task) =>
      filterPriority ? task.priority === filterPriority : true
    )
    .sort((a, b) => {
      if (!a.dueDate || !b.dueDate) return 0;
      const aTime = new Date(a.dueDate).getTime();
      const bTime = new Date(b.dueDate).getTime();
      return sortByDueDate === "asc" ? aTime - bTime : bTime - aTime;
    });

  /* =========================
     UI
  ========================= */

  return (
    <div className="dashboard-layout">
      <Header />

      <div className="dashboard-content">
        <Sidebar
          onTaskCreated={loadTasks}
          filterStatus={filterStatus}
          filterPriority={filterPriority}
          setFilterStatus={setFilterStatus}
          setFilterPriority={setFilterPriority}
          sortByDueDate={sortByDueDate}
          setSortByDueDate={setSortByDueDate}
        />

        <main className="task-section">
          {/* Tabs */}
          <div className="tabs">
            <button
              className={activeTab === "assigned" ? "active" : ""}
              onClick={() => setActiveTab("assigned")}
            >
              Assigned to Me
            </button>

            <button
              className={activeTab === "created" ? "active" : ""}
              onClick={() => setActiveTab("created")}
            >
              Created by Me
            </button>

            <button
              className={activeTab === "overdue" ? "active" : ""}
              onClick={() => setActiveTab("overdue")}
            >
              Overdue
            </button>
          </div>

          {/* Task List */}
          {loading ? (
            <p>Loading tasks...</p>
          ) : (
            <div className="task-list">
              {visibleTasks.length === 0 && <p>No tasks found</p>}

              {visibleTasks.map((task) => (
                <div key={task.id} className="task-card">
                  <h3>{task.title}</h3>

                  {task.description && <p>{task.description}</p>}

                  <label>
                    <strong>Status:</strong>{" "}
                    <select
                      value={task.status}
                      onChange={async (e) => {
                        await updateTask(task.id, {
                          status: e.target.value as
                            | "TODO"
                            | "IN_PROGRESS"
                            | "REVIEW"
                            | "COMPLETED",
                        });
                      }}
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="REVIEW">Review</option>
                      <option value="COMPLETED">Completed</option>
                    </select>
                  </label>

                  <p>
                    <strong>Priority:</strong> {task.priority}
                  </p>

                  <p>
                    <strong>Creator:</strong> {task.creator.name}
                  </p>

                  {task.assignedTo && (
                    <p>
                      <strong>Assigned To:</strong> {task.assignedTo.name}
                    </p>
                  )}

                  {task.dueDate && (
                    <p>
                      <strong>Due:</strong>{" "}
                      {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
