"use client";

import Link from "next/link";
import React, { useState } from "react";
import { usePathname } from "next/navigation";
import ProfileModal from "@/components/profile/profileModal";
import { LayoutDashboard, CheckCircle, User, List } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const [isProfileOpen, setProfileOpen] = useState(false);

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "Tasks", path: "/tasks", icon: <List size={18} /> },
  ];

  return (
    <div className="w-64 bg-white dark:bg-gray-900 shadow-md h-full p-5 flex flex-col">
      <h2 className="text-2xl font-bold mb-8 text-gray-800 dark:text-white">Task Manager</h2>

      <nav className="flex flex-col gap-2">
        {menu.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition 
            ${
              pathname === item.path
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            }`}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
        
        {/* Profile Button */}
        <button
          onClick={() => {
            console.log("Profile button clicked - opening modal");
            setProfileOpen(true);
          }}
          className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          <User size={18} />
          Profile
        </button>
      </nav>

      {/* Profile Modal */}
      <ProfileModal isOpen={isProfileOpen} onClose={() => setProfileOpen(false)} />
    </div>
  );
}
