import RoomSetter from "@/components/home/RoomSetter";
import UserCard from "@/components/profile/UserCard";
import { useRoomStore } from "@/store/room.store";
import { SocketStatus, useSocketStore } from "@/store/socket.store";
import { Redirect } from "expo-router";
import React, { useEffect } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const { subscribeToRoomEvents, room } = useRoomStore();
  const { connectionStatus } = useSocketStore();

  useEffect(() => {
    if (connectionStatus === SocketStatus.CONNECTED) subscribeToRoomEvents();
  }, [connectionStatus]);

  if (room) return <Redirect href={"/(play)/room"} />;
  return (
    <SafeAreaView className={"themed-view gap-4"}>
      <View className="h-1/2">
        <UserCard />
      </View>
      <View className="h-1/2 gap-4">
        <RoomSetter setterType={"Create"} />
        <RoomSetter setterType={"Join"} />
      </View>
    </SafeAreaView>

    //
  );
};
export default Home;
