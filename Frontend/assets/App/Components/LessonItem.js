// LessonItem.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function LessonItem({ title, percent, onPress }) {
  return (
    <TouchableOpacity style={styles.lessonCard} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.lessonText}>{title}</Text>

      {percent !== undefined && (
        <>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${percent}%` }]} />
          </View>

          <Text style={styles.percent}>{percent}%</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  lessonCard: {
    backgroundColor: "#23232a",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 3,
  },

  lessonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
    letterSpacing: 0.1,
  },

  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "#33343b",
    borderRadius: 20,
    marginTop: 8,
    overflow: "hidden",
  },

  progressFill: {
    height: 8,
    backgroundColor: "#6366F1",
    borderRadius: 20,
  },

  percent: {
    color: "#6366F1",
    marginTop: 5,
    fontSize: 13,
    fontWeight: "700",
    alignSelf: "flex-end",
    letterSpacing: 0.1,
  },
});
