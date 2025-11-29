import { StatusBar } from "expo-status-bar";
import { useColorScheme, StyleSheet } from "react-native";
import { useFonts } from "expo-font";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useCallback } from "react";
import * as SplashScreen from "expo-splash-screen";

// SCREENS
import Home from "./assets/App/Screens/Home";
import Welcome from "./assets/App/Screens/Welcome";
import Login from "./assets/App/Screens/Login";
import SignUp from "./assets/App/Screens/SignUp";
import Start from "./assets/App/Screens/Start";
import HearAbout from "./assets/App/Screens/HearAbout";
import WhyCoding from "./assets/App/Screens/WhyCoding";
import CodingBackground from "./assets/App/Screens/CodingBackground";
import ChooseLanguage from "./assets/App/Screens/ChooseLanguage";
import StudyPlan from "./assets/App/Screens/StudyPlan";
import Profile from "./assets/App/Screens/Profile";
import LeaderBoard from "./assets/App/Screens/LeaderBoard";
import Training from "./assets/App/Screens/Training";

import ChatCodeScreen from "./assets/App/Screens/ChatCodeScreen";
import LessonDetail from "./assets/App/Screens/LessonDetail";
import PracticeExercise from "./assets/App/Screens/PracticeExercise";

import Tabs from "./assets/App/Components/Tabs";
import { AuthProvider } from "./assets/App/context/AuthContext";

const Stack = createNativeStackNavigator();

export default function App() {
  const [fontLoaded] = useFonts({
    outfit: require("./assets/fonts/Outfit-Regular.ttf"),
    "outfit-bold": require("./assets/fonts/Outfit-Bold.ttf"),
    "outfit-medium": require("./assets/fonts/Outfit-SemiBold.ttf"),
  });

  useEffect(() => {
    SplashScreen.preventAutoHideAsync();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (fontLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontLoaded]);

  if (!fontLoaded) return null;

  return (
    <AuthProvider>
      <NavigationContainer onReady={onLayoutRootView}>
        <StatusBar style="light" backgroundColor="#1E1E1E" translucent={false} />

        <Stack.Navigator screenOptions={{ headerShown: false }}>

          {/* AUTH FLOW */}
          <Stack.Screen name="Welcome" component={Welcome} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="SignUp" component={SignUp} />
          <Stack.Screen name="Start" component={Start} />
          <Stack.Screen name="HearAbout" component={HearAbout} />
          <Stack.Screen name="WhyCoding" component={WhyCoding} />
          <Stack.Screen name="CodingBackground" component={CodingBackground} />
          <Stack.Screen name="ChooseLanguage" component={ChooseLanguage} />
          <Stack.Screen name="StudyPlan" component={StudyPlan} />
          <Stack.Screen name="Profile" component={Profile} />
          <Stack.Screen name="LeaderBoard" component={LeaderBoard} />
          <Stack.Screen name="Training" component={Training} />
          <Stack.Screen name="ChatCodeScreen" component={ChatCodeScreen} />
          <Stack.Screen name="LessonDetail" component={LessonDetail} />
          <Stack.Screen name="PracticeExercise" component={PracticeExercise} />


          {/* MAIN APP WITH TABS */}
          <Stack.Screen name="Tabs" component={Tabs} />

        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
