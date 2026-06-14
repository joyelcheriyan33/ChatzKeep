"use client";

import socket from "../socket";
import { useState, useEffect } from "react";
import API from "../services/api";

type Props = {
  selectedUser: string;
};

export default function ChatWindow({
  selectedUser,
}: Props) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [currentUserId, setCurrentUserId] =
    useState("");

  useEffect(() => {
    const userId =
      localStorage.getItem("userId") || "";

    setCurrentUserId(userId);
  }, []);

  useEffect(() => {
    if (currentUserId) {
      loadMessages();
    }
  }, [currentUserId]);

  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, []);

  const loadMessages = async () => {
    try {
      const res = await API.get(
        `/messages/${currentUserId}`
      );

      setMessages(res.data);
    } catch (error) {
      console.log("Load Error:", error);
    }
  };

  const handleSend = async () => {
    if (!message.trim()) return;

    try {
      await API.post("/messages", {
        sender: currentUserId,
        receiver: currentUserId,
        text: message,
      });

      socket.emit("sendMessage", {
        sender: currentUserId,
        text: message,
      });

      setMessage("");
    } catch (error) {
      console.log("Send Error:", error);
      alert("Failed to send message");
    }
  };

  return (
    <div className="flex flex-col flex-1 h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b border-gray-400 p-5 bg-white">
        <h2 className="font-bold text-xl text-gray-900">
          {selectedUser}
        </h2>
      </div>

      {/* Messages */}
      <div className="flex-1 p-5 overflow-y-auto">
        {messages.length === 0 ? (
          <p className="text-gray-700 font-medium">
            No messages yet...
          </p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`mb-3 ${
                msg.sender === currentUserId
                  ? "text-right"
                  : "text-left"
              }`}
            >
              <div
                className={`inline-block px-4 py-3 rounded-xl ${
                  msg.sender === currentUserId
                    ? "bg-[#2E8B7D] text-white"
                    : "bg-gray-200 text-black"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input */}
      <div className="border-t border-gray-400 p-4 bg-white flex gap-3">
        <input
          type="text"
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          placeholder="Type a message..."
          className="flex-1 border-2 border-gray-500 rounded-xl p-3 text-gray-900 placeholder:text-gray-600"
        />

        <button
          onClick={handleSend}
          className="bg-[#2E8B7D] text-white px-6 rounded-xl hover:bg-[#25695f]"
        >
          Send
        </button>
      </div>
    </div>
  );
}