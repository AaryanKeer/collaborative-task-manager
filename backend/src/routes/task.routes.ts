import { Router } from "express";
import { TaskController } from "../controllers/task.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();
const controller = new TaskController();

// All task routes require authentication
router.use(authenticate);

/* =====================
   DASHBOARD ROUTES
===================== */

// Tasks assigned to logged-in user
router.get("/assigned", controller.getAssigned);

// Tasks created by logged-in user
router.get("/created", controller.getCreated);

// Overdue tasks (assigned to user)
router.get("/overdue", controller.getOverdue);

/* =====================
   TASK CRUD
===================== */

router.post("/", controller.createTask);
router.patch("/:id", controller.updateTask);
router.delete("/:id", controller.deleteTask);

export default router;
