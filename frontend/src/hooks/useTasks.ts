// src/hooks/useTasks.ts
import { useState, useEffect } from "react";
import api from "@/services/api";

export type Task = {
  id: number;
  title: string;
  description?: string;
  status: string;
  createdAt: string;
};

export function useTasks(initialPage = 1, initialLimit = 10) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  const fetch = async () => {
    setLoading(true);
    try {
      const q: any = { page, limit };
      if (search) q.search = search;
      if (status) q.status = status;
      const res = await api.get("/tasks", { params: q });
      setTasks(res.data.tasks);
      setTotal(res.data.total);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, [page, limit, search, status]);

  const create = async (payload: { title: string; description?: string }) => {
    const res = await api.post("/tasks", payload);
    await fetch();
    return res.data;
  };

  const update = async (id: number, payload: any) => {
    await api.put(`/tasks/${id}`, payload);
    await fetch();
  };

  const remove = async (id: number) => {
    await api.delete(`/tasks/${id}`);
    await fetch();
  };

  const toggle = async (id: number, status?: "pending" | "done") => {
    const body = status ? { status } : {};
    await api.put(`/tasks/${id}/toggle`, body);
    await fetch();
  };

  return {
    tasks, total, page, setPage, limit, setLimit, search, setSearch, status, setStatus, loading,
    fetch, create, update, remove, toggle,
  };
}
