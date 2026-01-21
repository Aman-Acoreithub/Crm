export const socketLogin = (socket, credentials) => {
    return new Promise((resolve, reject) => {
        if (!socket) return reject("Socket not connected");

        socket.emit("auth.login", credentials);

        const onSuccess = (data) => {
            cleanup();
            resolve(data);
        };

        const onError = (err) => {
            cleanup();
            reject(err);
        };

        function cleanup() {
            socket.off("auth.success", onSuccess);
            socket.off("auth.error", onError);
            socket.off("error", onError);
        }

        socket.on("auth.success", onSuccess);
        socket.on("auth.error", onError);
        socket.on("error", onError);
    });
};
