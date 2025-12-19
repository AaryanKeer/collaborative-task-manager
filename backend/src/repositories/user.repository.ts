import { prisma } from "../config/prisma";

export class UserRepository {
  // =====================
  // AUTH RELATED
  // =====================

  create(data: { name: string; email: string; password: string }) {
    return prisma.user.create({ data });
  }

  findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  // =====================
  // PROFILE RELATED
  // =====================

  findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });
  }

  updateName(id: string, name: string) {
    return prisma.user.update({
      where: { id },
      data: { name },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });
  }
}
