import { colors } from "@/theme/colors";
import { Tabs } from "expo-router";
import { SymbolView } from "expo-symbols";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.copper,
        tabBarInactiveTintColor: colors.copperLight,
        tabBarStyle: {
          backgroundColor: colors.copperDark,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <SymbolView name="house.fill" tintColor={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          headerShown: true,
          tabBarIcon: ({ color }) => (
            <SymbolView name="gearshape.fill" tintColor={color} />
          ),
        }}
      />
    </Tabs>
  );
}
