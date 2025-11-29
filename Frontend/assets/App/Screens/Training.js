import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";


export default function Training() {
  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <Text style={styles.title}>Hello!</Text>
      <Text style={styles.subtitle}>
        Keep practicing to achieve your learning goal
      </Text>

      {/* PROBLEM OF THE DAY CARD */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name="calendar-outline" size={20} color="#B5B5C3" />
            <Text style={styles.cardTitle}>Problem of the day</Text>
          </View>

          <TouchableOpacity style={styles.arrowButton}>
            <Ionicons name="chevron-forward" size={20} color="#E0E0FF" />
          </TouchableOpacity>
        </View>

        <Text style={styles.cardText}>
          No problems to solve. Complete more topics to unlock a new problem.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.PRIMARY,
    paddingHorizontal: 22,
    paddingTop: 70,
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: 0.2,
    marginBottom: 2,
  },

  subtitle: {
    color: "#e5e7eb",
    fontSize: 15,
    marginTop: 4,
    marginBottom: 26,
    fontWeight: "500",
    lineHeight: 22,
  },

  card: {
    backgroundColor: "#18181b",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#23232a",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 4,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },

  cardTitle: {
    color: "#E6E6E6",
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 10,
    letterSpacing: 0.1,
  },

  arrowButton: {
    backgroundColor: "#6366F1",
    padding: 8,
    borderRadius: 50,
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },

  cardText: {
    color: "#AFAFAF",
    fontSize: 15,
    marginTop: 14,
    fontWeight: "500",
    lineHeight: 22,
  },
});
