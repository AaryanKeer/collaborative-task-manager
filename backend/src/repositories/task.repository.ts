import { prisma } from "../config/prisma";
import { TaskPriority, TaskStatus } from "@prisma/client";

export class TaskRepository {
  create(data: {
    title: string;
    description?: string;
    creatorId: string;
    assignedToId?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
  }) {
    return prisma.task.create({
      data,
      include: {
        creator: true,
        assignedTo: true,
      },
    });
  }

  findAll() {
    return prisma.task.findMany({
      include: {
        creator: true,
        assignedTo: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  findById(id: string) {
    return prisma.task.findUnique({
      where: { id },
      include: {
        creator: true,
        assignedTo: true,
      },
    });
  }

  update(
    id: string,
    data: {
      title?: string;
      description?: string;
      status?: TaskStatus;
      priority?: TaskPriority;
      assignedToId?: string | null;
      dueDate?: Date | null;
    }
  ) {
    return prisma.task.update({
      where: { id },
      data,
      include: {
        creator: true,
        assignedTo: true,
      },
    });
  }

  delete(id: string) {
    return prisma.task.delete({
      where: { id },
    });
  }

  findByUser(userId: string) {
    return prisma.task.findMany({
      where: {
        OR: [{ creatorId: userId }, { assignedToId: userId }],
      },
      include: {
        creator: true,
        assignedTo: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  findCreatedByUser(userId: string) {
    return prisma.task.findMany({
      where: { creatorId: userId },
      include: { creator: true, assignedTo: true },
      orderBy: { createdAt: "desc" },
    });
  }

  //  ADD THIS
  findAssignedToUser(userId: string) {
    return prisma.task.findMany({
      where: { assignedToId: userId },
      include: { creator: true, assignedTo: true },
      orderBy: { dueDate: "asc" },
    });
  }

  //  ADD THIS
  findOverdueTasks(userId: string) {
    return prisma.task.findMany({
      where: {
        assignedToId: userId,
        dueDate: { lt: new Date() },
        status: { not: TaskStatus.COMPLETED},
      },
      include: { creator: true, assignedTo: true },
      orderBy: { dueDate: "asc" },
    });
  }
}
