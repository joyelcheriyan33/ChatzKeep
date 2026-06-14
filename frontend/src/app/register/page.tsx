"use client";

import Image from "next/image";
import { useState } from "react";
import API from "../../services/api";

export default function RegisterPage() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    website: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    try {
      const res = await API.post(
        "/auth/register",
        formData
      );

      alert("Registration Successful");

      console.log(res.data);
    } catch (error: any) {
      alert(
        error.response?.data?.message ||
          "Registration Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F5F5F5]">
      {/* Left */}
      <div className="w-1/2 flex items-center justify-center">
        <div className="bg-white w-[450px] rounded-[30px] shadow-lg p-10">
          <h1 className="text-center text-4xl font-bold text-[#2E8B7D] mb-8">
            ChatzKeep
          </h1>

          <h2 className="text-center text-3xl font-bold mb-8">
            Register
          </h2>

          {step === 1 && (
            <>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full border border-gray-400 rounded-xl p-4 mb-4"
              />

              <input
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="Website"
                className="w-full border border-gray-400 rounded-xl p-4 mb-4"
              />

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="w-full border border-gray-400 rounded-xl p-4 mb-4"
              />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full border border-gray-400 rounded-xl p-4 mb-6"
              />

              <button
                onClick={() => setStep(2)}
                className="w-full bg-[#2E8B7D] text-white py-4 rounded-xl"
              >
                Next
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address"
                className="w-full border border-gray-400 rounded-xl p-4 mb-4"
              />

              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                className="w-full border border-gray-400 rounded-xl p-4 mb-4"
              />

              <input
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="State"
                className="w-full border border-gray-400 rounded-xl p-4 mb-4"
              />

              <input
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Pincode"
                className="w-full border border-gray-400 rounded-xl p-4 mb-6"
              />

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="w-1/2 bg-gray-500 text-white py-4 rounded-xl"
                >
                  Back
                </button>

                <button
                  onClick={handleRegister}
                  className="w-1/2 bg-[#2E8B7D] text-white py-4 rounded-xl"
                >
                  Register
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Right */}
      <div className="w-1/2 flex items-center justify-center bg-white">
        <Image
          src={
            step === 1
              ? "/images/register-team.png"
              : "/images/register-doctor.png"
          }
          alt="Register"
          width={900}
          height={900}
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
}