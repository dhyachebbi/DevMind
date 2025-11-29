import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import OptionButton from "../Components/OptionButton";
import Colors from "../../Colors/Colors";
import { Ionicons, FontAwesome6 , AntDesign ,MaterialIcons, Entypo } from "@expo/vector-icons";

export default function HearAbout({ navigation }) {
  const handlePress = () => {
    navigation.navigate("WhyCoding");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>How did you hear about DevMind?</Text>

      <OptionButton
        icon={<AntDesign name="tik-tok" size={24} color="white" />}
        label="TikTok"
        onPress={handlePress}
      />

      <OptionButton
        icon={<Ionicons name="logo-google" size={24} color="white" />}
        label="Google Search"
        onPress={handlePress}
      />

      <OptionButton
        icon={<Entypo name="news" size={24} color="white" />}
        label="News/article/blog"
        onPress={handlePress}
      />

      <OptionButton
        icon={<Ionicons name="logo-google-playstore" size={24} color="white" />}
        label="Play Store"
        onPress={handlePress}
      />

      <OptionButton
        icon={<FontAwesome6 name="meta" size={24} color="white" />}
        label="Facebook/Instagram"
        onPress={handlePress}
      />

      <OptionButton
        icon={<Ionicons name="people" size={24} color="white" />}
        label="Friends/family"
        onPress={handlePress}
      />

      <OptionButton
        icon={<Ionicons name="logo-youtube" size={24} color="white" />}
        label="YouTube"
        onPress={handlePress}
      />

      <OptionButton
        icon={<MaterialIcons name="leaf" size={24} color="white" />}
        label="Other"
        onPress={handlePress}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 90,
    paddingHorizontal: 22,
    backgroundColor: Colors.PRIMARY,
    flexGrow: 1,
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 28,
  },
});
