import { Alert } from "react-native";
import { io, Socket } from "socket.io-client";
import { create } from "zustand";

export enum SocketStatus {
  IDLE,
  CONNECTING,
  CONNECTED,
  DISCONNECTED,
  CONNECTION_TIMEOUT,
}

type SocketState = {
  socket: Socket | null;
  connectionStatus: SocketStatus;
  connectSocket: () => void;
};
export const useSocketStore = create<SocketState>((set) => ({
  socket: null,
  connectionStatus: SocketStatus.IDLE,
  connectSocket: () => {
    try {
      set({ connectionStatus: SocketStatus.CONNECTING });
      const socket = io(process.env.EXPO_PUBLIC_SERVER_URL, {
        transports: ["websocket"],
        timeout: 5000,
      });

      socket.on("connect_error", () => {
        if (
          useSocketStore.getState().connectionStatus !==
          SocketStatus.CONNECTION_TIMEOUT
        ) {
          Alert.alert(
            "Connection Error",
            "Socket cannot connect to server. Restart app or try again later.",
          );
          socket.disconnect();
          set({
            socket: null,
            connectionStatus: SocketStatus.CONNECTION_TIMEOUT,
          });
        }
      });

      socket.on("connect", () => {
        set({
          socket,
          connectionStatus: SocketStatus.CONNECTED,
        });
      });

      socket.on("disconnect", () => {
        socket.disconnect();
        set({ socket: null, connectionStatus: SocketStatus.DISCONNECTED });
      });
    } catch (e: any) {
      Alert.alert("Socket Error", e.toString());
    }
  },
}));
