import { z } from "zod";

/**
 * Shared rule:
 * Only allow emails ending with @example.com
 */
const exampleEmailSchema = z
  .string()
  .email("Invalid email address")
  .refine(
    (email) => email.endsWith("@example.com"),
    "Only @example.com emails are allowed"
  );

/* =====================
   LOGIN SCHEMA
===================== */
export const loginSchema = z.object({
  email: exampleEmailSchema,
  password: z.string().min(6, "Password must be at least 6 characters"),
});

/* =====================
   REGISTER SCHEMA
===================== */
export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: exampleEmailSchema,
  password: z.string().min(6, "Password must be at least 6 characters"),
});

/* =====================
   TYPES
===================== */
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
