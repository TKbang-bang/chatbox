import { createContext, useEffect, useState } from "react";
import socketService from "../services/socket.service";

export const SocketContext = createContext(null);

const SocketContextProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const getSocket = async () => {
      const socketFromService = await socketService();
      if (!socketFromService) return;

      setSocket(socketFromService);
    };

    getSocket();
  }, []);

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};

export default SocketContextProvider;
