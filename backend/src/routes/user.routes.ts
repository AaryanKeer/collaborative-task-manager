import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();
const controller = new UserController();

/**
 * All user routes require authentication
 */
router.use(authenticate);

/**
 * =========================
 * USER PROFILE
 * =========================
 */

// GET current logged-in user's profile
// GET /api/users/me
router.get("/me", controller.getMyProfile);

// UPDATE current logged-in user's profile (name)
// PATCH /api/users/me
router.patch("/me", controller.updateMyProfile);

/**
 * =========================
 * USERS LIST (FOR TASK ASSIGNMENT)
 * =========================
 */

// GET all users (id, name, email)
// GET /api/users
router.get("/", controller.getAllUsers);

export default router;
