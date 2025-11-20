"use client";
import React from "react";
import { Edit2, Trash2, CheckCircle2, Circle } from "lucide-react";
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
  // Status toggle handler
  const handleToggle = async () => {
    try {
      const newStatus = task.status === "pending" ? "done" : "pending";
      await onToggle(task.id, newStatus);
      toastSuccess(`Task marked as ${newStatus}!`);
    } catch (err) {
      toastError("Failed to update status!");
    }
  };

  // Delete handler
  const handleDelete = async () => {
    try {
      await onDelete(task.id);
      toastSuccess("Task deleted successfully!");
    } catch (err) {
      toastError("Failed to delete task!");
    }
  };

  const isPending = task.status === "pending";

  return (
    <div className="bg-white dark:bg-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800">
      {/* Header: Title & Toggle */}
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-1">
            {task.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-2 line-clamp-2">
            {task.description || "No description provided"}
          </p>
        </div>

        {/* Beautiful Toggle Switch */}
        <button
          onClick={handleToggle}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
            isPending
              ? "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 hover:bg-amber-200 dark:hover:bg-amber-900/50"
              : "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50"
          }`}
          title={`Click to mark as ${isPending ? "done" : "pending"}`}
        >
          {isPending ? (
            <>
              <Circle size={18} className="animate-pulse" />
              <span>Pending</span>
            </>
          ) : (
            <>
              <CheckCircle2 size={18} className="animate-bounce" />
              <span>Done</span>
            </>
          )}
        </button>
      </div>

      {/* Footer: Date & Actions */}
      <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span>{new Date(task.createdAt).toLocaleDateString()}</span>
        </div>

        <div className="flex gap-2">
          {/* Edit Button */}
          <button
            onClick={() => onEdit(task)}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md transform hover:scale-105"
          >
            <Edit2 size={16} />
            <span>Edit</span>
          </button>

          {/* Delete Button */}
          <button
            onClick={handleDelete}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-lg transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md transform hover:scale-105"
          >
            <Trash2 size={16} />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
}
