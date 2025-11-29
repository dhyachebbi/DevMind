import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";


export default function Leaderboard() {
  const [tab, setTab] = useState("week");

  const top3 = [
    {
      rank: 1,
      name: "Rishabh Gangwar",
      problems: 667,
      photo: "https://i.pravatar.cc/150?img=1",
      trophy: "trophy",
      color: "#FFD700",
    },
    {
      rank: 2,
      name: "Vladislav",
      problems: 597,
      photo: null,
      trophy: "trophy-outline",
      color: "#A0A0A0",
    },
    {
      rank: 3,
      name: "Conor James Giles",
      problems: 518,
      photo: "https://i.pravatar.cc/150?img=3",
      trophy: "trophy",
      color: "#CD7F32",
    },
  ];

  const others = [
    { rank: 3507, name: "Amin Fitri", problems: 3, color: "#E65100" },
    { rank: 3508, name: "Chebbi Dhia", problems: 3, color: "#FF7043", highlight: true },
    { rank: 3509, name: "Ismail Dinc", problems: 3, color: "#C2185B" },
    { rank: 3510, name: "Roman Popov", problems: 3, color: "#303F9F" },
    { rank: 3511, name: "Joao Ferreira", problems: 3, color: "#FFCC80" },
    { rank: 3512, name: "Aaditya Patil", problems: 3, color: "#FFA000" },
    { rank: 3513, name: "Vinay kumar Reddy", problems: 3, color: "#6D4C41" },
  ];

  const renderItem = ({ item }) => {
    const isTop3 = item.rank <= 3;

    return (
      <View style={[styles.row, isTop3 && styles.top3Row, item.highlight && styles.highlightRow]}>
        <Text style={styles.rank}>{item.rank}</Text>

        {/* Avatar */}
        {isTop3 ? (
          <Image source={{ uri: item.photo }} style={styles.avatar} />
        ) : (
          <View style={[styles.circle, { backgroundColor: item.color }]}>
            <Text style={styles.circleText}>
              {item.name.charAt(0)}
            </Text>
          </View>
        )}

        {/* Name */}
        <Text style={styles.name}>{item.name}</Text>

        {/* Problems */}
        <View style={styles.rightSection}>
          {isTop3 && (
            <Ionicons
              name={item.trophy}
              size={18}
              color={item.color}
              style={{ marginRight: 6 }}
            />
          )}
          <Text style={styles.problems}>{item.problems}</Text>
          <Text style={styles.problemsLabel}>problems</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Leaderboard</Text>
      <Text style={styles.subtitle}>Update in 1 day 8 hours 3 minutes</Text>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => setTab("day")}>
          <Text style={[styles.tab, tab === "day" && styles.activeTab]}>
            Day
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setTab("week")}>
          <Text style={[styles.tab, tab === "week" && styles.activeTab]}>
            Week
          </Text>
        </TouchableOpacity>
      </View>

      {/* Divider underline */}
      <View style={styles.underlineContainer}>
        {tab === "week" && <View style={styles.underline} />}
      </View>

      {/* TOP 3 */}
      <FlatList
        data={top3}
        renderItem={renderItem}
        keyExtractor={(item) => item.rank.toString()}
        scrollEnabled={false}
      />

      {/* Dots */}
      <Text style={styles.dots}>...</Text>

      {/* OTHERS */}
      <FlatList
        data={others}
        renderItem={renderItem}
        keyExtractor={(item) => item.rank.toString()}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.PRIMARY,
    paddingTop: 70,
    paddingHorizontal: 20,
  },

  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 8,
    letterSpacing: 0.5,
  },

  subtitle: {
    color: "#888",
    fontSize: 14,
    marginBottom: 25,
    fontWeight: "500",
  },

  tabs: {
    flexDirection: "row",
    marginBottom: 10,
  },

  tab: {
    color: "#666",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 30,
    paddingBottom: 5,
  },

  activeTab: {
    color: "#FFF",
  },

  underlineContainer: {
    width: "100%",
    height: 1,
    backgroundColor: "#333",
    marginBottom: 20,
  },

  underline: {
    width: 40,
    height: 3,
    backgroundColor: "#6C63FF",
    position: "absolute",
    bottom: 0,
    borderRadius: 2,
  },

  row: {
    flexDirection: "row",
    paddingVertical: 16,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },

  highlightRow: {
    backgroundColor: "#252530",
    borderRadius: 12,
    marginVertical: 4,
    paddingHorizontal: 10,
    borderBottomWidth: 0,
    borderWidth: 1,
    borderColor: "#3E3E55",
  },

  top3Row: {
    borderBottomWidth: 0,
    marginBottom: 8,
    backgroundColor: "#1E1E24",
    borderRadius: 12,
    paddingHorizontal: 10,
  },

  rank: {
    color: "#888",
    width: 40,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 15,
    borderWidth: 2,
    borderColor: "#333",
  },

  circle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  circleText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },

  name: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },

  rightSection: {
    alignItems: "flex-end",
  },

  problems: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },

  problemsLabel: {
    color: "#666",
    fontSize: 12,
    marginTop: 2,
  },

  dots: {
    color: "#444",
    fontSize: 24,
    textAlign: "center",
    marginVertical: 15,
    letterSpacing: 2,
  },
});
