// app/_layout.js
import { Ionicons } from "@expo/vector-icons";
import { Slot, useRouter, useSegments } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useTheme from "../../hook/useTheme";

export default function CustomLayout() {
  const router = useRouter();
  const segments = useSegments();
  const current = segments[segments.length - 1] || "index";

  const { colors, isDarkMode } = useTheme();

  console.log("colors", colors);

  const styles = createCustomStyles(colors);

  // ✅ all icons from Ionicons only
  const tabs = [
    { name: "index", label: "Home", icon: "home-outline" },
    { name: "membership", label: "Membership", icon: "card-outline" },
    { name: "gym", label: "Gym", icon: "barbell-outline" }, // Ionicons barbell instead of dumbbell
    { name: "profile", label: "Profile", icon: "person-outline" },
  ];

  return (
    <View style={{ flex: 1 }}>
      {/* Screen content */}
      <View style={{ flex: 1, overflow:"scroll" }}>
        <Slot />
      </View>

      {/* Custom bottom nav */}
      <View style={styles.tabBar}>
        {tabs.map((tab) => {
          const isActive = current === tab.name;

          return (
            <TouchableOpacity
              key={tab.name}
              onPress={() =>
                router.push(`/${tab.name === "index" ? "" : tab.name}`)
              }
              style={styles.tabItem}
            >
              {/* Icon with active background circle */}
              <View
                style={[
                  styles.iconWrapper,
                  isActive && styles.activeIconWrapper,
                ]}
              >
                <Ionicons
                  name={tab.icon}
                  size={22}
                  style={styles.icon}
                  // style={{color:styles.icon}}
                />

                {/* Label */}
                <Text style={styles.label}>{tab.label}</Text>
              </View>

              {/* Dot indicator */}
              {isDarkMode ? (
                <View
                  style={{
                    backgroundColor: isActive ? "#e7e7e9" : "#1e2939",
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    marginTop: 1,
                  }}
                />
              ) : (
                <View
                  style={{
                    backgroundColor: isActive ? "#666" : "white",
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    marginTop: 1,
                  }}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

function createCustomStyles(colors) {
  const styles = StyleSheet.create({
    tabBar: {
      flexDirection: "row",
      justifyContent: "space-around",
      paddingVertical: 10,
      borderTopWidth: 1,
      borderColor: "#eee",
      backgroundColor: colors?.white,
      color: "white",
    },
    tabItem: {
      alignItems: "center",
      justifyContent: "center",
      flex: 1,
    },
    iconWrapper: {
      padding: 8,
      paddingInline: 16,
      borderRadius: 12,
      display: "flex",
      alignItems: "center",
      backgroundColor: colors?.white,
    },
    activeIconWrapper: {
      backgroundColor: colors?.grayBg, // circle background
    },
    icon: {
      color: colors?.secondary,
    },
    label: {
      fontSize: 12,
      marginTop: 0,
      fontWeight: "500",
      color: colors?.secondary,
    },
    showDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      marginTop: 1,
    },
  });

  return styles;
}
