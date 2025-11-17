// Handles all CRUD + pagination + filter + search + toggle
// Ensures tasks belong to logged-in user

import prisma from "../config/prisma";

export class TaskService {
  // Create
  static async createTask(data: {
    title: string;
    description?: string;
    userId: number;
  }) {
    return prisma.task.create({ data });
  }

  // List + Pagination + Filters + Search
  static async getTasks(
    userId: number,
    page: number,
    limit: number,
    search?: string,
    status?: string
  ) {
    const skip = (page - 1) * limit;

    const where: any = { userId };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    if (status) {
      where.status = status;
    }

    const tasks = await prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    });

    const total = await prisma.task.count({ where });

    return { tasks, total };
  }

  // Get by ID
  static getTaskById(id: number, userId: number) {
    return prisma.task.findFirst({ where: { id, userId } });
  }

  // Update
  static updateTask(id: number, userId: number, data: any) {
    return prisma.task.updateMany({
      where: { id, userId },
      data,
    });
  }

  // Delete
  static deleteTask(id: number, userId: number) {
    return prisma.task.deleteMany({
      where: { id, userId },
    });
  }

  // Toggle status

  // Toggle or set status explicitly
  static async setStatus(
    id: number,
    userId: number,
    status?: "pending" | "done"
  ) {
    const task = await prisma.task.findFirst({ where: { id, userId } });
    if (!task) return null;

    const newStatus =
      status ?? (task.status === "pending" ? "done" : "pending");
    return prisma.task.update({
      where: { id },
      data: { status: newStatus },
    });
  }

  // static async toggleStatus(id: number, userId: number) {
  //   const task = await prisma.task.findFirst({ where: { id, userId } });

  //   if (!task) return null;

  //   const newStatus = task.status === "pending" ? "done" : "pending";

  //   return prisma.task.update({
  //     where: { id },
  //     data: { status: newStatus },
  //   });
  // }
}
