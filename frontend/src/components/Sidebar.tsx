"use client";

import Link from "next/link";
import {
  MessageSquare,
  Settings,
  Upload,
} from "lucide-react";

import { logout } from "../utils/auth";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="w-[250px] bg-[#2E8B7D] text-white h-screen p-6 flex flex-col">
      <div>
        <h1 className="text-3xl font-bold mb-10">
          ChatzKeep
        </h1>

        <div className="space-y-6">
          {/* Messages */}
          <Link href="/chat">
            <div className="flex items-center gap-3 cursor-pointer hover:text-gray-200">
              <MessageSquare size={20} />
              <span>Messages</span>
            </div>
          </Link>

          {/* Upload Resume */}
          <Link href="/upload">
            <div className="flex items-center gap-3 cursor-pointer hover:text-gray-200">
              <Upload size={20} />
              <span>Upload Resume</span>
            </div>
          </Link>

          {/* Settings */}
          <Link href="/settings">
            <div className="flex items-center gap-3 cursor-pointer hover:text-gray-200">
              <Settings size={20} />
              <span>Settings</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Logout Button */}
      <div className="mt-auto">
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold"
        >
          Logout
        </button>
      </div>
    </div>
  );
}