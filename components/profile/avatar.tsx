import { useAuthStore } from "@/store/auth.store";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React from "react";
import { Alert, Image, TouchableOpacity, View } from "react-native";

type AvatarProps = {
  userAvatar: string | null;
  size: number;
  editable?: boolean;
};

const Avatar = ({ userAvatar, size, editable }: AvatarProps) => {
  const { user, setUser } = useAuthStore();

  const onEditAvatar = async () => {
    if (!user) return;

    // No permissions request is necessary for launching the image library.
    // Manually request permissions for videos on iOS when `allowsEditing` is set to `false`
    // and `videoExportPreset` is `'Passthrough'` (the default), ideally before launching the picker
    // so the app users aren't surprised by a system dialog after picking a video.
    // See "Invoke permissions for videos" sub section for more details.
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission required",
        "Permission to access the media library is required.",
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      user.setAvatar(result.assets[0].uri);
      setUser(user);
    }
  };

  return (
    <View
      style={{ height: size, width: size }}
      className="border border-white rounded-full bg-black relative"
    >
      <Image
        source={
          userAvatar
            ? { uri: userAvatar }
            : require("../../assets/images/react-logo.png")
        }
        style={{ height: "100%", width: "100%" }}
        className="rounded-full overflow-hidden"
        resizeMode={"contain"}
      />
      {editable && (
        <TouchableOpacity
          onPress={onEditAvatar}
          className="absolute bottom-0 right-0 z-10 bg-gray-400 rounded-full p-1"
        >
          <Ionicons name="image" size={size * 0.2} color="white" />
        </TouchableOpacity>
      )}
    </View>
  );
};
export default Avatar;
