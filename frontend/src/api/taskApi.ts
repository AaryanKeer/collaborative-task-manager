import api from "./axios";

/* =========================
   TYPES
========================= */

export type TaskStatus =
  | "TODO"
  | "IN_PROGRESS"
  | "REVIEW"
  | "COMPLETED";

export type TaskPriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "URGENT";


// Task type (matches backend Prisma model)
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  createdAt: string;
  creator: {
    id: string;
    name: string;
  };
  assignedTo?: {
    id: string;
    name: string;
  };
}

/* =========================
   PAYLOADS
========================= */

// Create task payload
export interface CreateTaskPayload {
  title: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string;
  assignedToId?: string;
}

// Update task payload
export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string | null;
  assignedToId?: string | null;
}

/* =========================
   DASHBOARD APIs
========================= */

// Tasks ASSIGNED to logged-in user
export const getAssignedTasks = async (): Promise<Task[]> => {
  const res = await api.get("/tasks/assigned");
  return res.data;
};

// Tasks CREATED by logged-in user
export const getCreatedTasks = async (): Promise<Task[]> => {
  const res = await api.get("/tasks/created");
  return res.data;
};

// OVERDUE tasks for logged-in user
export const getOverdueTasks = async (): Promise<Task[]> => {
  const res = await api.get("/tasks/overdue");
  return res.data;
};

/* =========================
   TASK CRUD
========================= */

// Create new task
export const createTask = async (data: CreateTaskPayload): Promise<Task> => {
  const res = await api.post("/tasks", data);
  return res.data;
};

// Update task
export const updateTask = async (
  id: string,
  data: UpdateTaskPayload
): Promise<Task> => {
  const res = await api.patch(`/tasks/${id}`, data);
  return res.data;
};

// Delete task
export const deleteTask = async (id: string): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};
