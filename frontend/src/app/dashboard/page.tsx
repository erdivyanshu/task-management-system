"use client";

import DashboardLayout from "@/layouts/DashboardLayout";
import Link from "next/link";
import { useTasks } from "@/hooks/useTasks";
import { useAuth } from "@/store/AuthContext";
import { useRouter } from "next/navigation";
import { CheckCircle, Clock, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { tasks, loading } = useTasks();

  if (authLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    router.push("/auth/login");
    return null;
  }

  const recentTasks = tasks.slice(0, 6);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              Welcome, {user.name}!
            </h1>
            <p className="text-gray-500 dark:text-gray-300 mt-1">
              Here are your recent tasks
            </p>
          </div>
        </div>

        {/* Task Grid */}
        {loading ? (
          <div className="text-gray-600 dark:text-gray-300">Loading...</div>
        ) : recentTasks.length === 0 ? (
          <div className="text-gray-500 dark:text-gray-300 bg-white dark:bg-gray-800 p-6 rounded-xl shadow text-center">
            No tasks available. Add some!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentTasks.map((task) => (
              <div
                key={task.id}
                className="p-5 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition cursor-pointer border border-gray-100 dark:border-gray-700"
              >
                <div className="flex justify-between items-start">
                  <div className="font-semibold text-lg text-gray-800 dark:text-white">
                    {task.title}
                  </div>
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full flex items-center gap-1 ${
                      task.status === "done"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {task.status === "done" ? (
                      <CheckCircle size={14} />
                    ) : (
                      <Clock size={14} />
                    )}
                    {task.status.toUpperCase()}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mt-3 text-sm line-clamp-2">
                  {task.description}
                </p>

                <div className="mt-4 text-xs text-gray-400 dark:text-gray-500">
                  Created: {new Date(task.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}

       {/* View All Button (Right Aligned) */}
        {recentTasks.length > 0 && (
          <div className="flex justify-end mt-4">
            <Link
              href="/tasks"
              className="flex items-center gap-1 px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
            >
              View All Tasks <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
