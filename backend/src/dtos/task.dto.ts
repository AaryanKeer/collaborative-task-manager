import { z } from "zod";
import { TaskPriority, TaskStatus } from "@prisma/client";

export const CreateTaskDto = z.object({
  title: z.string().max(100),
  description: z.string().optional(),
  dueDate: z.string().datetime().optional(),
  priority: z.nativeEnum(TaskPriority),
  assignedToId: z.string().uuid().optional(),
});

export const UpdateTaskDto = z.object({
  title: z.string().max(100).optional(),
  description: z.string().optional(),
  dueDate: z.string().datetime().optional(),
  priority: z.nativeEnum(TaskPriority).optional(),
  status: z.nativeEnum(TaskStatus).optional(),
  assignedToId: z.string().uuid().nullable().optional(),
});
