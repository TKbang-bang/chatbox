export const setUserOnline = (socket, onlineUsers) => {
  if (!socket.userID) return socket.disconnect(true);

  const userSocket = onlineUsers.get(socket.userID) || new Set();
  userSocket.add(socket.id);
  onlineUsers.set(socket.userID, userSocket);
};
