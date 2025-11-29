import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import Home from "../Screens/Home";
import StudyPlan from "../Screens/StudyPlan";
import Profile from "../Screens/Profile";
import LeaderBoard from "../Screens/LeaderBoard";
import Training from "../Screens/Training";

import ChatBubble from "./ChatBubble";
import { View } from "react-native";

const Tab = createBottomTabNavigator();

export default function Tabs() {
  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: { backgroundColor: "#1c1c1c" },
          tabBarActiveTintColor: "#6c63ff",
          tabBarInactiveTintColor: "#777",
        }}
      >
        <Tab.Screen
          name="Training"
          component={Training}
          options={{
            tabBarIcon: ({ color }) => <MaterialCommunityIcons name="dumbbell" color={color} size={24} />,
          }}
        />

        <Tab.Screen
          name="StudyPlan"
          component={StudyPlan}
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="playlist-check" color={color} size={24} />
            ),
          }}
        />

        <Tab.Screen
          name="Leaderboard"
          component={LeaderBoard}
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="trophy-outline" color={color} size={24} />
            ),
          }}
        />

        <Tab.Screen
          name="Profile"
          component={Profile}
          options={{
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="account-circle-outline" color={color} size={26} />
            ),
          }}
        />
      </Tab.Navigator>
      <ChatBubble />
    </View>
  );
}
