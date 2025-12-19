import { useEffect, useState } from "react";
import { createTask } from "../../api/taskApi";
import { getUsers, type User } from "../../api/userApi";
import "./CreateTaskForm.css";


interface Props {
  onTaskCreated: () => void;
}

// Match backend enum exactly
type TaskPriority = "LOW" | "MEDIUM" | "HIGH";

const CreateTaskForm = ({ onTaskCreated }: Props) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
  const [dueDate, setDueDate] = useState("");
  const [assignedToId, setAssignedToId] = useState("");

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  /* =========================
     LOAD USERS FOR ASSIGNMENT
  ========================= */
  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch(() => alert("Failed to load users"));
  }, []);

  /* =========================
     SUBMIT TASK
  ========================= */
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createTask({
        title,
        description,
        priority,
        dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
        assignedToId: assignedToId || undefined,
      });

      // Reset form
      setTitle("");
      setDescription("");
      setPriority("MEDIUM");
      setDueDate("");
      setAssignedToId("");

      onTaskCreated();
    } catch {
      alert("Task creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={submit}>
      <h2>Create Task</h2>

      {/* TITLE */}
      <input
        placeholder="Task title"
        value={title}
        required
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* DESCRIPTION */}
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* PRIORITY */}
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as TaskPriority)}
      >
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
        <option value="URGENT">Urgent</option>

      </select>

      {/* DUE DATE */}
      <input
        type="datetime-local"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      {/* ASSIGN TO USER */}
      <select
        value={assignedToId}
        onChange={(e) => setAssignedToId(e.target.value)}
      >
        <option value="">Assign to (optional)</option>
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      <button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create Task"}
      </button>
    </form>
  );
};

export default CreateTaskForm;
