"use client";

import { useAuth } from "@/store/AuthContext";
import { toastSuccess } from "@/utils/toast";
import { useRouter } from "next/navigation";
import { LogOut, Moon, Sun } from "lucide-react";
import { useState } from "react";

export default function Topbar() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    router.push("/auth/login");
    toastSuccess("Logged out successfully");
    logout?.();
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className="h-16 bg-white dark:bg-gray-900 shadow flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">
        {/* <button
          onClick={toggleDarkMode}
          className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button> */}

        <span className="text-gray-700 dark:text-gray-300 font-medium">
          {user?.name}
        </span>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
}
