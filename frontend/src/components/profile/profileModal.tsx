"use client";

import React from "react";
import { X, CheckCircle, Clock, ListTodo } from "lucide-react";
import { useAuth } from "@/store/AuthContext";
import { useTaskStats } from "@/hooks/useTaskStats";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { user } = useAuth();
  const { stats, loading } = useTaskStats();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop blur overlay */}
      <div 
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div 
        className="fixed inset-0 flex justify-center items-center z-50 pointer-events-none"
      >
        <div 
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-8 relative pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition"
        >
          <X size={24} />
        </button>

        {/* User info */}
        <div className="flex flex-col items-center gap-4">
          {/* Default user photo - Avatar with gradient */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex justify-center items-center text-4xl text-white font-bold shadow-lg">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          {/* Name */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            {user?.name}
          </h2>

          {/* Email */}
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {user?.email}
          </p>

          {/* Divider */}
          <div className="w-full h-px bg-gray-200 dark:bg-gray-700 my-2"></div>

          {/* Task Statistics */}
          <div className="w-full">
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-4 text-center">
              Task Statistics
            </h3>
            
            {loading ? (
              <div className="text-center text-gray-500 dark:text-gray-400 py-4">
                Loading statistics...
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {/* Total Tasks */}
                <div className="flex flex-col items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <ListTodo className="text-blue-600 dark:text-blue-400 mb-2" size={24} />
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {stats.total}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Total
                  </p>
                </div>

                {/* Pending Tasks */}
                <div className="flex flex-col items-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
                  <Clock className="text-yellow-600 dark:text-yellow-400 mb-2" size={24} />
                  <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                    {stats.pending}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Pending
                  </p>
                </div>

                {/* Completed Tasks */}
                <div className="flex flex-col items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <CheckCircle className="text-green-600 dark:text-green-400 mb-2" size={24} />
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {stats.completed}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Completed
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
