import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import LessonItem from "../Components/LessonItem";

// Lesson content data
const lessonsData = {
  "Basic data types": {
    title: "Basic data types",
    content: {
      sections: [
        {
          title: "Strings",
          text: "Whenever you want to use textual information in your program, you'll have to work with strings. In Python, the string type is called str. Strings are extremely common and useful. As discussed, string literals may be delimited using either single or double quotes.",
          examplesTitle: "• Examples of strings in double quotes:",
          examples: [
            'print("")           # an empty string',
            'print("string")     # one word',
            'print("Hello, world!")  # a sentence',
          ],
          examplesTitle2: "• Examples of strings in single quotes:",
          examples2: [
            "print('a')          # a single character",
            "print('1234')       # a sequence of digits",
            "print('Bonjour, le monde!')  # a sentence",
          ],
          additionalText: "In a real program, a string can represent an email of a person or an organization.",
          finalText: "As you can see, strings are very easy to use!",
        },
        {
          title: "Numerical types",
          text: "Numbers are essential for any programmer. You can hardly write any program without numbers. Let's take a look at some basic numerical operations in Python.",
        },
      ],
    },
  },
  "Writing first program": {
    title: "Writing first program",
    content: {
      sections: [
        {
          title: "Introduction",
          text: "Welcome to your first Python program! In this lesson, you'll learn how to write and run your very first program.",
          examplesTitle: "• Your first program:",
          examples: [
            'print("Hello, World!")',
          ],
          additionalText: "This simple program prints 'Hello, World!' to the console. It's a tradition in programming to start with this program.",
        },
      ],
    },
  },
};

export default function StudyPlan({ navigation }) {
  const [open1, setOpen1] = useState(true);
  const [open2, setOpen2] = useState(false);

  const handleLessonPress = (lessonTitle) => {
    const lessonData = lessonsData[lessonTitle];
    if (lessonData) {
      navigation.navigate("LessonDetail", lessonData);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Study plan</Text>
      <Text style={styles.subtitle}>for: Python Fundamentals with Practical Projects</Text>

      {/* CARD 1 */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.cardHeader} onPress={() => setOpen1(!open1)}>
          <Text style={styles.cardTitle}>Getting started with Python programming</Text>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name={open1 ? "chevron-up" : "chevron-down"} size={20} color="#ccc" />
            <Text style={styles.cardTime}>45 min</Text>
          </View>
        </TouchableOpacity>

        {open1 && (
          <View style={styles.cardBody}>
            <LessonItem
              title="Writing first program"
              percent={16}
              onPress={() => handleLessonPress("Writing first program")}
            />
            <LessonItem
              title="Multi-line programs"
              onPress={() => handleLessonPress("Multi-line programs")}
            />
            <LessonItem
              title="Program execution"
              onPress={() => handleLessonPress("Program execution")}
            />
          </View>
        )}
      </View>

      {/* CARD 2 */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.cardHeader} onPress={() => setOpen2(!open2)}>
          <Text style={styles.cardTitle}>Working with data types and variables</Text>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name={open2 ? "chevron-up" : "chevron-down"} size={20} color="#ccc" />
            <Text style={styles.cardTime}>1 hour</Text>
          </View>
        </TouchableOpacity>

        {open2 && (
          <View style={styles.cardBody}>
            <LessonItem
              title="Basic data types"
              onPress={() => handleLessonPress("Basic data types")}
            />
            <LessonItem
              title="Variables"
              onPress={() => handleLessonPress("Variables")}
            />
            <LessonItem
              title="Quotes and multi-line strings"
              onPress={() => handleLessonPress("Quotes and multi-line strings")}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    padding: 18,
    paddingTop: 54,
  },
  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  subtitle: {
    color: "#aaa",
    fontSize: 15,
    marginBottom: 26,
    letterSpacing: 0.2,
  },
  card: {
    backgroundColor: "#1c1c1c",
    borderRadius: 16,
    marginBottom: 22,
    paddingVertical: 18,
    paddingHorizontal: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingBottom: 2,
    paddingTop: 2,
  },
  cardTitle: {
    color: "white",
    fontSize: 17,
    fontWeight: "700",
    flex: 1,
    letterSpacing: 0.2,
  },
  cardTime: {
    color: "#b3b3b3",
    fontSize: 13,
    marginLeft: 8,
    fontWeight: "500",
  },
  cardBody: {
    paddingHorizontal: 16,
    marginTop: 12,
    borderLeftWidth: 2,
    borderLeftColor: "#6366F1",
    borderRadius: 8,
    backgroundColor: "#23234a33",
    paddingVertical: 8,
  },
});
