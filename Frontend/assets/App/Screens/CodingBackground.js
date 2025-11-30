import React from "react";
import { Text, StyleSheet, ScrollView } from "react-native";
import OptionButton from "../Components/OptionButton";
import { Entypo, FontAwesome5, FontAwesome6 } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import Colors from "../../Colors/Colors";


export default function CodingBackground({ route, navigation }) {
  const { why_coding } = route.params || {};

  const handlePress = (experience) => {
    navigation.navigate("ChooseLanguage", { why_coding, experience });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>What's your coding background?</Text>

      <OptionButton
        icon={<Entypo name="cloud" size={22} color="white" />}
        label="I have no coding experience"
        onPress={() => handlePress('none')}
      />

      <OptionButton
        icon={<FontAwesome5 name="cloud-sun" size={24} color="white" />}
        label="I have some basic understanding of programming concepts."
        onPress={() => handlePress('basic')}
      />

      <OptionButton
        icon={<FontAwesome6 name="cloud-sun" size={24} color="white" />}
        label="I have written some projects"
        onPress={() => handlePress('projects')}
      />

      <OptionButton
        icon={<FontAwesome5 name="sun" size={24} color="white" />}
        label="I am working professional"
        onPress={() => handlePress('professional')}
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
