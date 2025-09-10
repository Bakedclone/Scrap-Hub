import React from "react";
import { StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { COLORS } from "../theme/theme";
import Icon from "react-native-vector-icons/FontAwesome";

import HomeScreen from "../screens/HomeScreen";
import AttendenceScreen from "../screens/AttendenceScreen";
import WorkerScreen from "../screens/WorkerScreen";
import RateScreen from "../screens/RateScreen";

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBarStyle,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: () => <Icon name="home" size={25} sytle={styles.iconStyle} />,
        }}
      />
      <Tab.Screen
        name="Worker"
        component={WorkerScreen}
        options={{
          tabBarIcon: () => <Icon name="users" size={20} sytle={styles.iconStyle} />,
        }}
      />
      <Tab.Screen
        name="Attendence"
        component={AttendenceScreen}
        options={{
          tabBarIcon: () => <Icon name="calendar" size={20} sytle={styles.iconStyle} />,
        }}
      />
      <Tab.Screen
        name="Rates"
        component={RateScreen}
        options={{
          tabBarIcon: () => <Icon name="rupee" size={25} sytle={styles.iconStyle} />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    height: 60,
    position: "absolute",
    backgroundColor: COLORS.primaryWhiteHex,
    elevation: 0,
    borderTopColor: "transparent",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  iconStyle: {
    color: COLORS.primaryGreyHex,
  }
});

export default TabNavigator;
