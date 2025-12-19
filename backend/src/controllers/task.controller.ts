import { Response } from "express";
import { TaskService } from "../services/task.service";
import { CreateTaskDto, UpdateTaskDto } from "../dtos/task.dto";
import { AuthRequest } from "../middlewares/auth.middleware";
import { io } from "../server";

const taskService = new TaskService();

export class TaskController {
  // CREATE TASK
  async createTask(req: AuthRequest, res: Response) {
  const data = CreateTaskDto.parse(req.body);

  const task = await taskService.createTask({
    ...data,
    creatorId: req.user!.userId,
  });

  // 🔥 Notify all dashboards
  io.emit("task:updated", task);

  // 🔔 Notify assigned user
  if (task.assignedToId) {
    io.to(task.assignedToId).emit("task:assigned", {
      taskId: task.id,
      title: task.title,
    });
  }

  res.status(201).json(task);
}

  // TASKS ASSIGNED TO CURRENT USER
  async getAssigned(req: AuthRequest, res: Response) {
    const tasks = await taskService.getAssignedTasks(req.user!.userId);
    res.json(tasks);
  }

  // TASKS CREATED BY CURRENT USER
  async getCreated(req: AuthRequest, res: Response) {
    const tasks = await taskService.getCreatedTasks(req.user!.userId);
    res.json(tasks);
  }

  // OVERDUE TASKS
  async getOverdue(req: AuthRequest, res: Response) {
    const tasks = await taskService.getOverdueTasks(req.user!.userId);
    res.json(tasks);
  }

  // UPDATE TASK
  async updateTask(req: AuthRequest, res: Response) {
  const data = UpdateTaskDto.parse(req.body);

  const task = await taskService.updateTask(req.params.id, data);

  // 🔥 REAL-TIME UPDATE
  io.emit("task:updated", task);

  // 🔔 If assigned user changed
  if (data.assignedToId) {
    io.to(data.assignedToId).emit("task:assigned", {
      taskId: task.id,
      title: task.title,
    });
  }

  res.json(task);
}

  // DELETE TASK
  async deleteTask(req: AuthRequest, res: Response) {
    await taskService.deleteTask(req.params.id);
    res.status(204).send();
  }
}
