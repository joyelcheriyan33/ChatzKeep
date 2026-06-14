"use client";

import Sidebar from "../../components/Sidebar";
import { useState } from "react";
import API from "../../services/api";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      await API.post(
        "/upload/resume",
        formData
      );

      alert("Resume Uploaded Successfully");
    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-8">
          Upload Resume
        </h1>

        <div className="bg-white p-8 rounded-2xl shadow border-2 border-gray-400 max-w-xl">
          <input
            type="file"
            onChange={(e) =>
              setFile(
                e.target.files?.[0] || null
              )
            }
            className="mb-6 w-full border-2 border-gray-500 p-3 rounded-xl"
          />

          <button
            onClick={handleUpload}
            className="bg-[#2E8B7D] text-white px-6 py-3 rounded-xl"
          >
            Upload Resume
          </button>
        </div>
      </div>
    </div>
  );
}