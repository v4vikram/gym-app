import { Feather, FontAwesome6, Ionicons } from "@expo/vector-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";
import useTheme from "../../hook/useTheme";

export default function TabLayout() {
  const {colors} = useTheme()
  return (
    <Tabs
   screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: 90,
          paddingBottom: 30,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="member"
        options={{
          title: "member",
          tabBarIcon: ({ color }) => (
            <Feather name="credit-card" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="gym"
        options={{
          title: "Gym",
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="dumbbell" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => (
            <Ionicons name="settings-outline" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

export const tabBarStyles = StyleSheet.create({
  linkBase: {
    position: "relative",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8, // py-2
    paddingHorizontal: 12, // px-3
    borderRadius: 12, // rounded-xl
    transform: [{ scale: 1 }],
  },
  linkActive: {
    backgroundColor: "rgba(0, 122, 255, 0.1)", // bg-primary/10
    transform: [{ scale: 1.05 }], // scale-105
  },
  linkInactive: {
    color: "#6b7280", // text-gray-500
  },
  icon: {
    width: 24, // w-6
    height: 24, // h-6
  },
  label: {
    fontSize: 12, // text-xs
    fontWeight: "500", // font-medium
    marginTop: 4, // space-y-1 between icon and text
    textAlign: "center",
  },
  bar:{
    backgroundColor:"#ccc",
    paddingTop:"10px",
    borderTopColor:"red"
  },
  activeLabel: {
    color: "#0ea5e9", // text-primary
  },
  inactiveLabel: {
    color: "#6b7280", // text-gray-500
  },
  activeDot: {
    position: "absolute",
    bottom: -4, // -bottom-1
    width: 4, // w-1
    height: 4, // h-1
    backgroundColor: "#0ea5e9", // bg-primary
    borderRadius: 9999,
  },
});
