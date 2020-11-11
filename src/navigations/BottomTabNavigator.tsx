import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SettingScreen } from "../screens/settings/SettingsScreen";
import { Image, StyleSheet, View } from "react-native";
import { MyMatchesNavigator } from "./MyMatchesNavigator";
import { MatchSearchNavigator } from "./MatchSearchNavigator";

const Tab = createBottomTabNavigator();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBarOptions={{
        showLabel: false,
        style: {
          height: 72,
          shadowColor: "#EEF1F8",
          shadowRadius: 16,
          shadowBlur: -2,
          shadowOffset: 0,
          elevation: 6,
          shadowOpacity: 0.5,
          borderTopWidth: 0,
        },
      }}
      initialRouteName="MatchNavigator"
    >
      <Tab.Screen
        name="MatchNavigator"
        component={MatchSearchNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <View>
              <Image
                style={styles.icon}
                source={
                  focused
                    ? require("../../assets/icons/menu-dashboard/menu_dashboard.png")
                    : require("../../assets/icons/menu-dashboard/menu_dashboard_gray.png")
                }
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="MyMatches"
        component={MyMatchesNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <View>
              <Image
                style={styles.icon}
                source={
                  focused
                    ? require("../../assets/icons/date/date.png")
                    : require("../../assets/icons/date/date_gray.png")
                }
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingScreen}
        options={{
          tabBarLabel: "Profile",
          tabBarIcon: ({ focused }) => (
            <View>
              <Image
                style={styles.icon}
                source={
                  focused
                    ? require("../../assets/icons/users/user.png")
                    : require("../../assets/icons/users/user_gray.png")
                }
              />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  icon: {
    width: 22,
    height: 22,
  },
});
