// ✅ Fully TypeScript-safe with AuthRequest
// ✅ Uses req.user!.id from JWT middleware
// ✅ Handles all CRUD + toggle




import { Request, Response } from "express";
import { TaskService } from "../services/task.service";

export class TaskController {
  // Create a new task
  static async create(req: Request, res: Response) {
    try {
      const { title, description } = req.body;

      const task = await TaskService.createTask({
        title,
        description,
        userId:Number(req.user!), // comes from authMiddleware
      });

      return res.status(201).json(task);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to create task" });
    }
  }

  // Get all tasks with pagination, search, filter
  static async getAll(req: Request, res: Response) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const search = req.query.search?.toString();
      const status = req.query.status?.toString();

      const data = await TaskService.getTasks(
        Number(req.user!),
        page,
        limit,
        search,
        status
      );

      return res.json(data);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch tasks" });
    }
  }

  // Get single task by ID
  static async getOne(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const task = await TaskService.getTaskById(id, Number(req.user!));

      if (!task) return res.status(404).json({ error: "Task not found" });

      return res.json(task);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch task" });
    }
  }

  // Update a task
  static async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const result = await TaskService.updateTask(id, Number(req.user!), req.body);

      if (result.count === 0)
        return res
          .status(404)
          .json({ error: "Task not found or unauthorized" });

      return res.json({ message: "Task updated successfully" });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to update task" });
    }
  }

  // Delete a task
  static async delete(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const result = await TaskService.deleteTask(id, Number(req.user!));

      if (result.count === 0)
        return res
          .status(404)
          .json({ error: "Task not found or unauthorized" });

      return res.json({ message: "Task deleted successfully" });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to delete task" });
    }
  }

  //Toggle status between "pending" and "done"
  static async toggle(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const { status } = req.body;

      const task = await TaskService.setStatus(id, Number(req.user!), status);

      if (!task) return res.status(404).json({ error: "Task not found" });

      return res.json(task);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to toggle task status" });
    }
  }
}
