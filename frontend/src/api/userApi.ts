import api from "./axios";

/* =========================
   TYPES
========================= */

export interface User {
  id: string;
  name: string;
  email: string;
}

/* =========================
   USER LIST (TASK ASSIGNMENT)
========================= */

// Get all users (for assigning tasks)
export const getUsers = async (): Promise<User[]> => {
  const res = await api.get("/users");
  return res.data;
};

/* =========================
   USER PROFILE
========================= */

// Get current logged-in user's profile
export const getMyProfile = async (): Promise<User> => {
  const res = await api.get("/users/me");
  return res.data;
};

// Update current logged-in user's profile (name only)
export const updateMyProfile = async (name: string): Promise<User> => {
  const res = await api.patch("/users/me", { name });
  return res.data;
};
