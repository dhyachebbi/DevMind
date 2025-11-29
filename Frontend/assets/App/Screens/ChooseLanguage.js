import React from "react";
import { Text, StyleSheet, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import OptionButton from "../Components/OptionButton";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";


export default function ChooseLanguage() {
  const navigation = useNavigation();
  const handleSelect = () => {
    navigation.navigate("Tabs");
  };
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Which programming language do you want to learn?</Text>

      <OptionButton
        icon={<MaterialCommunityIcons name="language-java" size={26} color="white" />}
        label="Java"
        onPress={handleSelect}
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="language-javascript" size={26} color="white" />}
        label="JavaScript"
        onPress={handleSelect}
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="language-python" size={26} color="white" />}
        label="Python"
        onPress={handleSelect}
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="language-kotlin" size={26} color="white" />}
        label="Kotlin"
        onPress={handleSelect}
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="database-search" size={26} color="white" />}
        label="SQL"
        onPress={handleSelect}
      />

      <OptionButton
        icon={<Ionicons name="help-circle-outline" size={26} color="white" />}
        label="I'm not sure yet"
        onPress={handleSelect}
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
