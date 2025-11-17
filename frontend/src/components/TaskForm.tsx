"use client";
import React, { useState, useEffect } from "react";
import { Task } from "@/hooks/useTasks";
import { toastError, toastSuccess } from "@/utils/toast";

export default function TaskForm({
  initial,
  onCancel,
  onSave,
}: {
  initial?: Partial<Task>;
  onCancel: () => void;
  onSave: (data: { title: string; description?: string }) => Promise<void>;
}) {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTitle(initial?.title || "");
    setDescription(initial?.description || "");
  }, [initial]);

  const handleSave = async () => {
    if (!title.trim() || !description.trim()) {
      toastError("Both Title and Description are required!");
      return;
    }

    setLoading(true);
    try {
      await onSave({ title, description });
      toastSuccess(initial ? "Task updated successfully!" : "Task added successfully!");
    } catch (err: any) {
      toastError(err?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
        <h3 className="text-center text-xl font-bold mb-5">
          {initial ? "Update Task" : "Create Task"}
        </h3>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full border p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="w-full border p-3 rounded mb-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={4}
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-5 py-2 border rounded hover:bg-gray-100 transition"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className={`px-5 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? (initial ? "Updating..." : "Adding...") : initial ? "Update Task" : "Add Task"}
          </button>
        </div>
      </div>
    </div>
  );
}
