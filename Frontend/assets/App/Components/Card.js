import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Card({ title, time, children }) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.cardHeader}
        onPress={() => setOpen(!open)}
      >
        <Text style={styles.cardTitle}>{title}</Text>

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons name={open ? "chevron-up" : "chevron-down"} size={20} color="#ccc" />
          <Text style={styles.cardTime}>{time}</Text>
        </View>
      </TouchableOpacity>

      {open && <View style={styles.cardBody}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1c1c1c",
    borderRadius: 10,
    marginBottom: 20,
    paddingVertical: 20,
    paddingHorizontal: 5,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    alignItems: "center",
  },

  cardTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    paddingRight: 10,
  },

  cardTime: { color: "#b3b3b3", fontSize: 12, marginLeft: 6 },

  cardBody: { paddingHorizontal: 15, marginTop: 10 },
});
