import { createContext, useContext, useEffect, useState } from "react";
import io from "socket.io-client";
import { useAuthContext } from "./AuthContext";

const SocketContext = createContext(null);

export const useSocketContext = () => {
	const context = useContext(SocketContext);
	if (!context) {
		throw new Error("useSocketContext must be used inside SocketContextProvider");
	}
	return context;
};

export const SocketContextProvider = ({ children }) => {
	const { authUser } = useAuthContext();

	const [socket, setSocket] = useState(null);
	const [onlineUsers, setOnlineUsers] = useState([]);

	useEffect(() => {
		if (!authUser) return;

		const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

		const socketInstance = io(SOCKET_URL, {
			query: { userId: authUser._id },
			transports: ["websocket"],
		});

		setSocket(socketInstance);

		socketInstance.on("getOnlineUsers", (users) => {
			setOnlineUsers(users);
		});

		return () => {
			socketInstance.disconnect();
			setSocket(null);
			setOnlineUsers([]);
		};
	}, [authUser]);

	return (
		<SocketContext.Provider value={{ socket, onlineUsers }}>
			{children}
		</SocketContext.Provider>
	);
};
