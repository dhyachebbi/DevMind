import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import OptionButton from "../Components/OptionButton";
import Colors from "../../Colors/Colors";

import { Ionicons, Entypo, FontAwesome, MaterialIcons } from "@expo/vector-icons";

export default function WhyCoding({ navigation }) {
  const handlePress = (why_coding) => {
    navigation.navigate("CodingBackground", { why_coding });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Why are you learning to code?</Text>

      <OptionButton
        icon={<Ionicons name="laptop-outline" size={24} color="white" />}
        label="Start a programming-related career"
        onPress={() => handlePress('career')}
      />

      <OptionButton
        icon={<MaterialIcons name="show-chart" size={24} color="white" />}
        label="Get better at my current job"
        onPress={() => handlePress('job')}
      />

      <OptionButton
        icon={<Entypo name="network" size={24} color="white" />}
        label="Change technology stack"
        onPress={() => handlePress('change_stack')}
      />

      <OptionButton
        icon={<Ionicons name="book-outline" size={24} color="white" />}
        label="Complement my studies"
        onPress={() => handlePress('studies')}
      />

      <OptionButton
        icon={<FontAwesome name="puzzle-piece" size={24} color="white" />}
        label="Just for fun"
        onPress={() => handlePress('fun')}
      />

      <OptionButton
        icon={<MaterialIcons name="beach-access" size={24} color="white" />}
        label="For a different reason"
        onPress={() => handlePress('other')}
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
