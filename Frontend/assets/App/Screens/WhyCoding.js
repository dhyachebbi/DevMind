import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import OptionButton from "../Components/OptionButton";
import Colors from "../../Colors/Colors";

import { Ionicons, Entypo, FontAwesome, MaterialIcons } from "@expo/vector-icons";

export default function WhyCoding({ navigation }) {
  const handlePress = () => {
    navigation.navigate("CodingBackground");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Why are you learning to code?</Text>

      <OptionButton
        icon={<Ionicons name="laptop-outline" size={24} color="white" />}
        label="Start a programming-related career"
        onPress={handlePress}
      />

      <OptionButton
        icon={<MaterialIcons name="show-chart" size={24} color="white" />}
        label="Get better at my current job"
        onPress={handlePress}
      />

      <OptionButton
        icon={<Entypo name="network" size={24} color="white" />}
        label="Change technology stack"
        onPress={handlePress}
      />

      <OptionButton
        icon={<Ionicons name="book-outline" size={24} color="white" />}
        label="Complement my studies"
        onPress={handlePress}
      />

      <OptionButton
        icon={<FontAwesome name="puzzle-piece" size={24} color="white" />}
        label="Just for fun"
        onPress={handlePress}
      />

      <OptionButton
        icon={<MaterialIcons name="beach-access" size={24} color="white" />}
        label="For a different reason"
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
