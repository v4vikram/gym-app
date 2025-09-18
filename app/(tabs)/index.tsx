import useTheme from "@/hook/useTheme";
import { Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { toggleDarkMode } = useTheme();
  // console.log("user", user)
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>toggle theme</Text>
      </TouchableOpacity>
    </View>
  );
}
