import { useAuthStore } from "@/store/auth.store";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import cn from "clsx";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import Avatar from "./avatar";
import SocketConnectionIndicator from "./SocketConnectionIndicator";

const CornerInsignia = ({
  letter,
  customClassName,
  suit,
  onPressSuit,
}: {
  letter: string;
  customClassName?: string;
  suit: string;
  onPressSuit: () => void;
}) => {
  return (
    <View className={cn("self-start items-center", customClassName)}>
      <Text className="text text-4xl">{letter}</Text>
      <TouchableOpacity onPress={onPressSuit}>
        {suit === "spade" && (
          <MaterialCommunityIcons
            name="cards-spade"
            size={35}
            color={"white"}
          />
        )}
        {suit === "heart" && (
          <MaterialCommunityIcons
            name="cards-heart"
            size={35}
            color={"white"}
          />
        )}
        {suit === "diamond" && (
          <MaterialCommunityIcons
            name="cards-diamond"
            size={35}
            color={"white"}
          />
        )}
        {suit === "club" && (
          <MaterialCommunityIcons name="cards-club" size={35} color={"white"} />
        )}
      </TouchableOpacity>
    </View>
  );
};

const UserCard = () => {
  const { user, setUser } = useAuthStore();
  if (!user) return null;

  const onEditUsername = (newName: string) => {
    user.setUsername(newName);
    setUser(user);
  };

  const toggleSuit = () => {
    user.toggleSuit();
    setUser(user);
  };

  return (
    <View
      className={"flex-1 bg-zinc-900 border border-white p-8"}
      style={{ borderRadius: 8 }}
    >
      <CornerInsignia
        letter={user.username[0]}
        suit={user.suit}
        onPressSuit={toggleSuit}
        customClassName={"self-start"}
      />
      <View className={"flex-1 gap-2 items-center"}>
        <Avatar userAvatar={user.avatar} size={100} editable={true} />
        <TextInput
          className={"text text-3xl w-full text-center p-0"}
          value={user.username}
          editable={true}
          onChangeText={(text) => {
            onEditUsername(text);
          }}
        />
        <Text
          className={
            "text text-sm w-full text-center bg-slate-950 rounded-full"
          }
        >
          ID: {user.id}
        </Text>
        <SocketConnectionIndicator />
      </View>
      <CornerInsignia
        letter={user.username[0]}
        customClassName={"self-end rotate-180"}
        suit={user.suit}
        onPressSuit={toggleSuit}
      />
    </View>
  );
};

export default UserCard;
