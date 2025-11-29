import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Switch,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";

export default function Profile() {
  const [isRemindersEnabled, setIsRemindersEnabled] = useState(false);

  const toggleSwitch = () =>
    setIsRemindersEnabled((previousState) => !previousState);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity>
          <Ionicons name="settings-outline" size={24} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* User Card */}
      <View style={styles.userCard}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>C</Text>
        </View>
        <View>
          <Text style={styles.userName}>Chebbi Dhia</Text>
          <Text style={styles.userRole}>Learner</Text>
        </View>
      </View>

      {/* Streak Card */}
      <View style={styles.streakCard}>
        <View style={styles.streakHeader}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name="flame" size={24} color="#555" style={{ marginRight: 8 }} />
            <Text style={styles.streakCount}>0 day</Text>
          </View>
          <Text style={styles.streakLabel}>Solving problems streak</Text>
        </View>

        <View style={styles.daysContainer}>
          {[1, 2, 3, 4, 5].map((_, index) => (
            <View key={index} style={styles.dayIcon}>
              <Ionicons name="flame" size={20} color="#555" />
            </View>
          ))}
          <View style={[styles.dayIcon, styles.activeDayIcon]}>
            <Ionicons name="flame" size={20} color="#555" />
          </View>
        </View>

        <View style={styles.streakFooter}>
          <Text style={styles.streakFooterText}>your previous 5 days</Text>
          <Text style={styles.streakFooterText}>today</Text>
        </View>

        <TouchableOpacity style={styles.freezeButton}>
          <Text style={styles.freezeButtonText}>Get 1-day streak freeze</Text>
        </TouchableOpacity>
      </View>

      {/* Settings: Daily study reminders */}
      <View style={styles.settingsRow}>
        <Text style={styles.settingsText}>Daily study reminders</Text>
        <Switch
          trackColor={{ false: "#767577", true: "#6C63FF" }}
          thumbColor={isRemindersEnabled ? "#fff" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={isRemindersEnabled}
        />
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Ionicons name="cube-outline" size={24} color="#ccc" style={{ marginBottom: 5 }} />
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Projects</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="git-network-outline" size={24} color="#ccc" style={{ marginBottom: 5 }} />
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Courses</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="diamond-outline" size={24} color="#C58BF2" style={{ marginBottom: 5 }} />
          <Text style={styles.statValue}>15</Text>
          <Text style={styles.statLabel}>Gems</Text>
        </View>
      </View>

      {/* Achievements Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Achievements</Text>
        <TouchableOpacity>
          <Text style={styles.showAllText}>Show all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.achievementsGrid}>
        {/* Achievement 1 */}
        <View style={styles.achievementCard}>
          <Text style={styles.achievementTitle}>Topic Master</Text>
          <View style={styles.badgeContainer}>
            <Ionicons name="book" size={32} color="#64B5F6" />
          </View>
          <View style={styles.achievementFooter}>
            <Text style={styles.levelText}>Level 1</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="lock-closed-outline" size={12} color="#888" style={{ marginRight: 4 }} />
              <Text style={styles.levelText}>2</Text>
            </View>
          </View>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: "50%" }]} />
          </View>
        </View>

        {/* Achievement 2 */}
        <View style={styles.achievementCard}>
          <Text style={styles.achievementTitle}>Committed Learner</Text>
          <View style={styles.badgeContainer}>
            <Ionicons name="flame" size={32} color="#FFB74D" />
          </View>
          <View style={styles.achievementFooter}>
            <Text style={styles.levelText}>Level 1</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="lock-closed-outline" size={12} color="#888" style={{ marginRight: 4 }} />
              <Text style={styles.levelText}>2</Text>
            </View>
          </View>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: "70%" }]} />
          </View>
        </View>

        {/* Achievement 3 */}
        <View style={styles.achievementCard}>
          <Text style={styles.achievementTitle}>Project Mastery</Text>
          <View style={styles.badgeContainer}>
            <Ionicons name="cube" size={32} color="#81C784" />
          </View>
          <View style={styles.achievementFooter}>
            <Text style={styles.levelText}>Level 0</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="lock-closed-outline" size={12} color="#888" style={{ marginRight: 4 }} />
              <Text style={styles.levelText}>1</Text>
            </View>
          </View>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: "10%" }]} />
          </View>
        </View>

        {/* Achievement 4 */}
        <View style={styles.achievementCard}>
          <Text style={styles.achievementTitle}>Brilliant Mind</Text>
          <View style={styles.badgeContainer}>
            <Ionicons name="bulb" size={32} color="#BA68C8" />
          </View>
          <View style={styles.achievementFooter}>
            <Text style={styles.levelText}>Level 0</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="lock-closed-outline" size={12} color="#888" style={{ marginRight: 4 }} />
              <Text style={styles.levelText}>1</Text>
            </View>
          </View>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: "0%" }]} />
          </View>
        </View>
      </View>

      {/* About Me */}
      <View style={styles.aboutSection}>
        <Text style={styles.sectionTitle}>About me</Text>
        <TouchableOpacity>
          <Text style={styles.aboutLink}>View the full version of profile in web</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.PRIMARY,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E1E24",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FF5722",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  avatarText: {
    fontSize: 28,
    color: "white",
    fontWeight: "bold",
  },
  userName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: "#aaa",
  },
  streakCard: {
    backgroundColor: "#1E1E24",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  streakHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  streakCount: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  streakLabel: {
    color: "#aaa",
    fontSize: 14,
  },
  daysContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  dayIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#2B2B39",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
  },
  activeDayIcon: {
    borderColor: "#6C63FF",
    borderWidth: 2,
  },
  streakFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  streakFooterText: {
    color: "#888",
    fontSize: 12,
  },
  freezeButton: {
    borderWidth: 1,
    borderColor: "#444",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: "#252530",
  },
  freezeButtonText: {
    color: "#A0A0FF",
    fontSize: 16,
    fontWeight: "600",
  },
  settingsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1E1E24",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  settingsText: {
    color: "white",
    fontSize: 18,
    fontWeight: "500",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    backgroundColor: "#1E1E24",
    padding: 15,
    borderRadius: 16,
    alignItems: "center",
    marginHorizontal: 5,
  },
  statValue: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 2,
  },
  statLabel: {
    color: "#888",
    fontSize: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  showAllText: {
    color: "#A0A0FF",
    fontSize: 14,
  },
  achievementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  achievementCard: {
    width: "48%",
    backgroundColor: "#1E1E24",
    padding: 15,
    borderRadius: 16,
    marginBottom: 15,
    alignItems: "center",
  },
  achievementTitle: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
    textAlign: "center",
  },
  badgeContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2B2B39",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#333",
  },
  achievementFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 8,
  },
  levelText: {
    color: "#888",
    fontSize: 12,
  },
  progressBarBackground: {
    width: "100%",
    height: 4,
    backgroundColor: "#333",
    borderRadius: 2,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#6C63FF",
    borderRadius: 2,
  },
  aboutSection: {
    marginTop: 10,
    marginBottom: 20,
  },
  aboutLink: {
    color: "#aaa",
    fontSize: 14,
    marginTop: 10,
    textDecorationLine: "underline",
  },
});