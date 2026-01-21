"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";

export function useSocket() {
  const socket = getSocket();
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("🟢 Socket connected:", socket.id);
      setConnected(true);
    });

    socket.on("disconnect", (reason) => {
      console.log("🔴 Socket disconnected:", reason);
      setConnected(false);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      // ❌ do NOT disconnect here
    };
  }, [socket]);

  return { socket, connected };
}
