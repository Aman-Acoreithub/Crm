import { io } from "socket.io-client";
import { SOCKET_URL, SOCKET_OPTIONS } from "@/config/socket.config";

let socket;

export const getSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, SOCKET_OPTIONS);
  }
  return socket;
};
