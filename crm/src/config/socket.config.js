export const SOCKET_URL = "http://192.168.29.50:3001";

export const SOCKET_OPTIONS = {
    transports: ["websocket"],
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
};
