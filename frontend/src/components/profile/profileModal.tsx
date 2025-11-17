"use client";

import React from "react";
import { X } from "lucide-react";
import { useAuth } from "@/store/AuthContext";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { user } = useAuth(); // just reading user info

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start z-50 pt-20">
      <div className="bg-white rounded-xl shadow-lg w-96 p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          <X size={20} />
        </button>

        {/* User info */}
        <div className="flex flex-col items-center gap-4">
          {/* Default user photo */}
          <div className="w-20 h-20 rounded-full bg-gray-200 flex justify-center items-center text-2xl text-gray-500">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          {/* Name */}
          <p className="text-lg font-semibold">{user?.name}</p>

          {/* Email */}
          <p className="text-gray-600 text-sm">{user?.email}</p>

          {/* Task stats - commented out for now */}
          {/*
          <div className="mt-6 grid grid-cols-3 gap-4 text-center w-full">
            <div>
              <p className="text-gray-500 text-xs">Total</p>
              <p className="font-semibold">{totalTasks}</p>
            </div>
            <div>
              <p className="text-yellow-600 text-xs">Pending</p>
              <p className="font-semibold">{pendingTasks}</p>
            </div>
            <div>
              <p className="text-green-600 text-xs">Done</p>
              <p className="font-semibold">{doneTasks}</p>
            </div>
          </div>
          */}
        </div>
      </div>
    </div>
  );
}
