// components/CustomTabBar.jsx
import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function CustomTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200 px-4 py-2 z-40"
      style={{ paddingBottom: insets.bottom }}
    >
      <View className="flex-row justify-around items-center">
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;

          const IconComponent = options.tabBarIcon
            ? options.tabBarIcon({ color: isFocused ? "#0ea5e9" : "#6b7280", size: 24 })
            : null;

          return (
            <TouchableOpacity
              key={route.key}
              className={`relative flex-1 items-center py-2 px-3 rounded-xl ${
                isFocused ? "bg-sky-100 scale-105" : ""
              }`}
              onPress={() => {
                const event = navigation.emit({
                  type: "tabPress",
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!isFocused && !event.defaultPrevented) {
                  router.push(route.name);
                }
              }}
            >
              {IconComponent}
              <Text className={`text-xs font-medium ${isFocused ? "text-sky-500" : "text-gray-500"}`}>
                {label}
              </Text>
              {isFocused && (
                <View className="w-1 h-1 bg-sky-500 rounded-full absolute -bottom-1" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
