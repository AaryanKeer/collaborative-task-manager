import { Response } from "express";
import { prisma } from "../config/prisma";
import { AuthRequest } from "../middlewares/auth.middleware";

export class UserController {
  /**
   * GET ALL USERS
   * Used for: Assigning tasks to users
   */
  async getAllUsers(req: AuthRequest, res: Response) {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    res.json(users);
  }

  /**
   * GET CURRENT USER PROFILE
   * GET /api/users/me
   */
  async getMyProfile(req: AuthRequest, res: Response) {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    res.json(user);
  }

  /**
   * UPDATE CURRENT USER PROFILE
   * PATCH /api/users/me
   */
  async updateMyProfile(req: AuthRequest, res: Response) {
    const { name } = req.body;

    if (!name || name.trim().length < 2) {
      return res.status(400).json({ message: "Name must be at least 2 characters" });
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user!.userId },
      data: { name },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    res.json(updatedUser);
  }
}
