// src/app/tasks/page.tsx
"use client";
import React, { useState } from "react";
import Header from "@/components/Header";
import { useAuth } from "@/store/AuthContext";
import { useRouter } from "next/navigation";
import { useTasks } from "@/hooks/useTasks";
import TaskCard from "@/components/TaskCard";
import TaskForm from "@/components/TaskForm";

import { ListTodo, Clock, CheckCircle2 } from "lucide-react";
import { useTaskStats } from "@/hooks/useTaskStats";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { stats } = useTaskStats(); // Fetch stats
  const {
    tasks,
    total,
    page,
    setPage,
    limit,
    setLimit,
    search,
    setSearch,
    status,
    setStatus,
    loading: tasksLoading,
    create,
    update,
    remove,
    toggle,
  } = useTasks();
  const [openCreate, setOpenCreate] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  // Wait for auth check to complete
  if (authLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    // not authenticated -> redirect to login
    router.push("/auth/login");
    return null;
  }

  return (
    <div>
      <Header
        onSearch={(q) => setSearch(q)}
        onOpenCreate={() => setOpenCreate(true)}
      />
      <main className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Compact Filter Buttons */}
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {/* All Tasks Button */}
          <button
            onClick={() => setStatus(undefined)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 border ${
              !status
                ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200 dark:shadow-blue-900/20"
                : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/10"
            }`}
          >
            <ListTodo size={18} />
            <span>All Tasks</span>
            <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${!status ? "bg-white/20 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"}`}>
              {stats.total}
            </span>
          </button>

          {/* Pending Button */}
          <button
            onClick={() => setStatus("pending")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 border ${
              status === "pending"
                ? "bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-200 dark:shadow-amber-900/20"
                : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-amber-300 dark:hover:border-amber-700 hover:bg-amber-50 dark:hover:bg-amber-900/10"
            }`}
          >
            <Clock size={18} />
            <span>Pending</span>
            <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${status === "pending" ? "bg-white/20 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"}`}>
              {stats.pending}
            </span>
          </button>

          {/* Completed Button */}
          <button
            onClick={() => setStatus("done")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 border ${
              status === "done"
                ? "bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-200 dark:shadow-emerald-900/20"
                : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/10"
            }`}
          >
            <CheckCircle2 size={18} />
            <span>Completed</span>
            <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${status === "done" ? "bg-white/20 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"}`}>
              {stats.completed}
            </span>
          </button>
        </div>

        {tasksLoading ? (
          <div>Loading...</div>
        ) : (
          <div className="grid gap-3">
            {tasks.map((t) => (
              <TaskCard
                key={t.id}
                task={t}
                onEdit={(task) => setEditing(task)}
                onDelete={async (id) => {
                  await remove(id);
                }}
                onToggle={async (id) => {
                  await toggle(id);
                }}
              />
            ))}
          </div>
        )}

        <div className="flex justify-between items-center pt-4">
          <div className="flex gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className={`px-3 py-1 rounded border transition ${
                page <= 1
                  ? "bg-gray-200 text-gray-500 "
                  : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
              }`}
            >
              Prev
            </button>

            <button
              disabled={page * limit >= total}
              onClick={() => setPage(page + 1)}
              className={`px-3 py-1 rounded border transition ${
                page * limit >= total
                  ? "bg-gray-200 text-gray-500 "
                  : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
              }`}
            >
              Next
            </button>
          </div>

          <div>
            <label>Per page: </label>
            <select
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              className="border p-1 rounded"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>
        </div>
      </main>

      {openCreate && (
        <TaskForm
          onCancel={() => setOpenCreate(false)}
          onSave={async (payload) => {
            await create(payload);
            setOpenCreate(false);
          }}
        />
      )}

      {editing && (
        <TaskForm
          initial={editing}
          onCancel={() => setEditing(null)}
          onSave={async (payload) => {
            await update(editing.id, payload);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
