import React, { useState } from "react";
import { Text, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import OptionButton from "../Components/OptionButton";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";
import { saveOnboardingProfile, generateCourse } from "../services/api";


export default function ChooseLanguage({ route }) {
  const navigation = useNavigation();
  const { why_coding, experience } = route.params || {};
  const [loading, setLoading] = useState(false);

  const handleSelect = async (language) => {
    setLoading(true);
    try {
      // Save profile
      await saveOnboardingProfile({
        why_coding,
        experience,
        language
      });

      // Generate course using AI
      await generateCourse();

      // Navigate to main app
      navigation.navigate("Tabs");
    } catch (error) {
      console.error("Error saving profile or generating course:", error);
      alert("Error setting up your course. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ScrollView contentContainerStyle={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#6366F1" />
        <Text style={{ color: '#fff', marginTop: 20, fontSize: 18 }}>
          Generating your personalized course...
        </Text>
      </ScrollView>
    );
  }
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Which programming language do you want to learn?</Text>

      <OptionButton
        icon={<MaterialCommunityIcons name="language-java" size={26} color="white" />}
        label="Java"
        onPress={() => handleSelect('java')}
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="language-javascript" size={26} color="white" />}
        label="JavaScript"
        onPress={() => handleSelect('javascript')}
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="language-python" size={26} color="white" />}
        label="Python"
        onPress={() => handleSelect('python')}
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="language-kotlin" size={26} color="white" />}
        label="Kotlin"
        onPress={() => handleSelect('kotlin')}
      />

      <OptionButton
        icon={<MaterialCommunityIcons name="database-search" size={26} color="white" />}
        label="SQL"
        onPress={() => handleSelect('sql')}
      />

      <OptionButton
        icon={<Ionicons name="help-circle-outline" size={26} color="white" />}
        label="I'm not sure yet"
        onPress={() => handleSelect('python')}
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
