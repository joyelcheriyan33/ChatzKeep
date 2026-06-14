"use client";

import { useState } from "react";
import API from "../../services/api";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    try {
      const res = await API.post(
        "/auth/login",
        formData
      );

      localStorage.setItem(
  "token",
  res.data.token
);

localStorage.setItem(
  "userId",
  res.data.userId
);

      alert("Login Successful");

      router.push("/chat");
    } catch (error: any) {
      console.error(error);

      alert(
        error?.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F5F5F5]">
      {/* Left Side */}
      <div className="w-1/2 flex flex-col justify-center items-center">
        <div className="bg-white w-[420px] rounded-[30px] shadow-lg p-10 border border-gray-300">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#2E8B7D]">
              ChatzKeep
            </h1>
          </div>

          <h2 className="text-center text-3xl font-bold text-gray-900 mb-2">
            Login
          </h2>

          <p className="text-center text-gray-600 mb-8">
            Welcome back! Sign in to your account.
          </p>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email address"
            className="w-full border border-gray-400 rounded-xl p-4 mb-4 text-gray-900 placeholder:text-gray-500"
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full border border-gray-400 rounded-xl p-4 mb-6 text-gray-900 placeholder:text-gray-500"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-[#2E8B7D] hover:bg-[#267568] text-white py-4 rounded-xl font-semibold"
          >
            Login
          </button>

          <p className="text-center mt-6 text-gray-600">
            Don't have an account?
          </p>

          <Link
            href="/register"
            className="block text-center text-[#2E8B7D] font-semibold mt-1"
          >
            Register now
          </Link>
        </div>

        <p className="mt-8 text-gray-500 text-sm">
          ©2025 ChatzKeep. All rights reserved
        </p>
      </div>

      {/* Right Side */}
      <div className="w-1/2 relative">
        <Image
          src="/images/login-doctors.png"
          alt="Doctors"
          fill
          sizes="50vw"
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}