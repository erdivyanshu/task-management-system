// src/app/tasks/page.tsx
"use client";
import React, { useState } from "react";
import Header from "@/components/Header";
import { useAuth } from "@/store/AuthContext";
import { useRouter } from "next/navigation";
import { useTasks } from "@/hooks/useTasks";
import TaskCard from "@/components/TaskCard";
import TaskForm from "@/components/TaskForm";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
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
    loading,
    create,
    update,
    remove,
    toggle,
  } = useTasks();
  const [openCreate, setOpenCreate] = useState(false);
  const [editing, setEditing] = useState<any>(null);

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
      <main className="p-4 max-w-4xl mx-auto space-y-4">
        <div className="flex gap-2 items-center">
          <select
            value={status || ""}
            onChange={(e) => setStatus(e.target.value || undefined)}
            className="border p-1 rounded"
          >
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="done">Done</option>
          </select>
          <div className="ml-auto">Total: {total}</div>
        </div>

        {loading ? (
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
