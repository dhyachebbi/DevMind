import React from "react";
import { Text, StyleSheet, ScrollView } from "react-native";
import OptionButton from "../Components/OptionButton";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function ChooseLanguage() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Which programming language do you want to learn?</Text>

      <OptionButton
        icon={<MaterialCommunityIcons name="language-java" size={26} color="white" />}
        label="Java"
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="language-javascript" size={26} color="white" />}
        label="JavaScript"
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="language-python" size={26} color="white" />}
        label="Python"
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="language-kotlin" size={26} color="white" />}
        label="Kotlin"
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="database-search" size={26} color="white" />}
        label="SQL"
      />

      <OptionButton
        icon={<Ionicons name="help-circle-outline" size={26} color="white" />}
        label="I'm not sure yet"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 90,
    paddingHorizontal: 22,
    backgroundColor: "#000",
    flexGrow: 1,
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 28,
  },
});
