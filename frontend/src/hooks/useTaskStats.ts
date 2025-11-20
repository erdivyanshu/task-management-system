// src/hooks/useTaskStats.ts
import { useState, useEffect } from "react";
import api from "@/services/api";

export type TaskStats = {
  total: number;
  pending: number;
  completed: number;
};

export function useTaskStats() {
  const [stats, setStats] = useState<TaskStats>({
    total: 0,
    pending: 0,
    completed: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch all tasks without pagination to get accurate counts
      const res = await api.get("/tasks", {
        params: { page: 1, limit: 1000 }, // Large limit to get all tasks
      });
      
      const tasks = res.data.tasks || [];
      const total = res.data.total || 0;
      const pending = tasks.filter((t: any) => t.status === "pending").length;
      const completed = tasks.filter((t: any) => t.status === "done").length;

      setStats({ total, pending, completed });
    } catch (err) {
      console.error("Failed to fetch task stats:", err);
      setError("Failed to load task statistics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return { stats, loading, error, refetch: fetchStats };
}
