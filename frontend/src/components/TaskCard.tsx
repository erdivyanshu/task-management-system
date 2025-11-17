"use client";
import React from "react";
import { Edit2, Trash2 } from "lucide-react";
import { Task } from "@/hooks/useTasks";
import { toastSuccess, toastError } from "@/utils/toast";

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onToggle,
}: {
  task: Task;
  onEdit: (t: Task) => void;
  onDelete: (id: number) => void | Promise<void>;
  onToggle: (id: number, status: "pending" | "done") => void | Promise<void>;
}) {
  // Status change handler
  const handleStatusChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    try {
      await onToggle(task.id, e.target.value as "pending" | "done");
      toastSuccess("Status updated successfully!");
    } catch (err) {
      toastError("Failed to update status!");
    }
  };

  // Delete handler
  const handleDelete = async () => {
    try {
      await onDelete(task.id);
      toastSuccess("Deleted successfully!");
      // toastError("Deleted successfully!");
    } catch (err) {
      toastError("Failed to delete task!");
    }
  };

  return (
    <div className="bg-white shadow-md hover:shadow-lg transition rounded-xl p-5 flex flex-col justify-between border border-gray-200">
      {/* Header: Title & Status */}
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg text-gray-800">{task.title}</h3>
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              task.status === "done"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {task.status.toUpperCase()}
          </span>
          <select
            value={task.status}
            onChange={handleStatusChange}
            className="text-xs px-2 py-1 rounded border border-gray-300 cursor-pointer hover:border-gray-400 transition"
          >
            <option value="pending" className="text-yellow-700 font-medium">
              Pending
            </option>
            <option value="done" className="text-green-700 font-medium">
              Done
            </option>
          </select>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mt-3 line-clamp-3">
        {task.description}
      </p>

      {/* Footer: Created date & actions */}
      <div className="flex justify-between items-center mt-4 text-xs text-gray-500">
        <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm"
          >
            <Edit2 size={16} /> Update
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center gap-1 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm"
          >
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}
