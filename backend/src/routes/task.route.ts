import { Router } from "express";
import { TaskController } from "../controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, TaskController.create);
router.get("/", authMiddleware, TaskController.getAll);
router.get("/:id", authMiddleware, TaskController.getOne);
router.put("/:id", authMiddleware, TaskController.update);
router.delete("/:id", authMiddleware, TaskController.delete);
//router.patch("/:id/toggle", authMiddleware, TaskController.toggle);

export default router;
