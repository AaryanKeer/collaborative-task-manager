//authApi.ts


import api from "./axios";

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

/**
 * LOGIN USER
 */
export const loginUser = async (
  data: LoginPayload
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/login", data);

  // store token for protected requests
  localStorage.setItem("token", response.data.token);
  localStorage.setItem("user", JSON.stringify(response.data.user));

  return response.data;
};

/**
 * REGISTER USER
 */
export const registerUser = async (
  data: RegisterPayload
): Promise<{ id: string; name: string; email: string }> => {
  const response = await api.post("/auth/register", data, {
    withCredentials: false, // 🔴 TEMP TEST
  });
  return response.data;
};



/**
 * LOGOUT USER
 */
export const logoutUser = async () => {
  // clear token and user data from localStorage
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  try {
    await api.post("/auth/logout"); 
  } catch (err) {
    console.warn("Logout API failed", err);
  }
};

