"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "../../utils/auth";

import Sidebar from "../../components/Sidebar";

export default function SettingsPage() {
  const router = useRouter();

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.push("/login");
    }
  }, [router]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Settings
        </h1>

        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-300">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 rounded-full bg-[#2E8B7D] text-white flex items-center justify-center text-3xl font-bold">
              J
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Joyel Cheriyan
              </h2>

              <p className="text-gray-600">
                Student
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="font-semibold">
                Email
              </label>

              <input
                type="text"
                value="joyel@gmail.com"
                readOnly
                className="w-full border border-gray-400 rounded-xl p-3 mt-2"
              />
            </div>

            <div>
              <label className="font-semibold">
                Phone
              </label>

              <input
                type="text"
                value="+91 9876543210"
                readOnly
                className="w-full border border-gray-400 rounded-xl p-3 mt-2"
              />
            </div>

            <div className="col-span-2">
              <label className="font-semibold">
                Address
              </label>

              <input
                type="text"
                value="Chalakudy, Kerala"
                readOnly
                className="w-full border border-gray-400 rounded-xl p-3 mt-2"
              />
            </div>
          </div>

          <button className="mt-8 bg-[#2E8B7D] text-white px-6 py-3 rounded-xl">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}