"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import ChatList from "../../components/ChatList";
import ChatWindow from "../../components/ChatWindow";

export default function ChatPage() {
  const [selectedUser, setSelectedUser] =
    useState("Apollo Hospitals");

  return (
    <div className="flex">
      <Sidebar />

      <ChatList
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
      />

      <ChatWindow
        selectedUser={selectedUser}
      />
    </div>
  );
}