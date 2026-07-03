import { SocketStatus, useSocketStore } from "@/store/socket.store";
import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

function SocketConnectionIndicator() {
  const { connectionStatus, connectSocket } = useSocketStore();

  function IdleComponent() {
    return (
      <TouchableOpacity
        className="flex-row items-center bg-gray-500 gap-2 p-2 rounded-[8px]"
        onPress={connectSocket}
      >
        <Ionicons name="server" color={"white"} size={18} />
        <Text className="text-white">Connect to server?</Text>
      </TouchableOpacity>
    );
  }

  function LoadingComponent() {
    return (
      <View className="flex-row items-center bg-gray-500 gap-2 p-2 rounded-[8px]">
        <ActivityIndicator color={"white"} />
        <Text className="text-white">Connecting...</Text>
      </View>
    );
  }

  function ConnectedComponent() {
    return (
      <View className="flex-row items-center bg-green-500 gap-2 p-2 rounded-[8px]">
        <Ionicons name="checkmark" color={"white"} size={18} />
        <Text className="text-white">Connected!</Text>
      </View>
    );
  }

  function RetryComponent() {
    return (
      <TouchableOpacity
        className="flex-row items-center bg-red-500 gap-2 p-2 rounded-[8px]"
        onPress={connectSocket}
      >
        <Ionicons name="refresh" color={"white"} size={18} />
        <Text className="text-white">Retry connection</Text>
      </TouchableOpacity>
    );
  }

  function RenderComponent() {
    switch (connectionStatus) {
      case SocketStatus.CONNECTING:
        return <LoadingComponent />;
      case SocketStatus.CONNECTED:
        return <ConnectedComponent />;
      case SocketStatus.CONNECTION_TIMEOUT:
      case SocketStatus.DISCONNECTED:
        return <RetryComponent />;
      case SocketStatus.IDLE:
        return <IdleComponent />;
    }
  }

  return <RenderComponent />;
}

export default SocketConnectionIndicator;
