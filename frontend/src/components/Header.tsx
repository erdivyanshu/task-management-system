"use client";
import React from "react";
import Link from "next/link";
import { useAuth } from "@/store/AuthContext";
import { LayoutDashboard, Search, PlusCircle, LogOut } from "lucide-react";

export default function Header({
  onSearch,
  onOpenCreate,
}: {
  onSearch?: (q: string) => void;
  onOpenCreate?: () => void;
}) {
  const { logout } = useAuth();

  return (
    <div className="flex items-center justify-between p-4 bg-white shadow-sm border-b sticky top-0 z-50 backdrop-blur-md">
      
      {/* LEFT SECTION */}
      <div className="flex items-center gap-5">
        
        {/* Dashboard / Home Button */}
        <Link
          href="/dashboard"
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
        >
          <LayoutDashboard size={20} className="text-blue-600" />
          <span className="text-xl font-semibold text-gray-800">Task Manager</span>
        </Link>

        {/* Search Box */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            onChange={(e) => onSearch?.(e.target.value)}
            placeholder="Search tasks..."
            className="border rounded-lg pl-10 pr-3 py-1.5 w-48 focus:w-64 transition-all focus:border-blue-500 outline-none"
          />
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3">

        {/* Add Task */}
        <button
          onClick={onOpenCreate}
          className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <PlusCircle size={18} />
          <span>Add Task</span>
        </button>

        {/* Logout */}
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>

  );
}
