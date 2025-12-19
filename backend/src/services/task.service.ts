import { TaskRepository } from "../repositories/task.repository";

export class TaskService {
  private repo = new TaskRepository();

  // CREATE TASK
  createTask(data: any) {
    return this.repo.create({
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
    });
  }

  // UPDATE TASK
  updateTask(id: string, data: any) {
    return this.repo.update(id, {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
    });
  }

  // DELETE TASK
  deleteTask(id: string) {
    return this.repo.delete(id);
  }

  // TASKS ASSIGNED TO USER
  getAssignedTasks(userId: string) {
    return this.repo.findAssignedToUser(userId);
  }

  // TASKS CREATED BY USER
  getCreatedTasks(userId: string) {
    return this.repo.findCreatedByUser(userId);
  }

  // OVERDUE TASKS
  getOverdueTasks(userId: string) {
    return this.repo.findOverdueTasks(userId);
  }
}
