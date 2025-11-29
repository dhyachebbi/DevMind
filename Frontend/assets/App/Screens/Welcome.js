import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import Robot from "../../images/Robot.png";
import devMinde from "../../images/devmind.png"; 
import Colors from "../../Colors/Colors";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      <Image
        source={devMinde}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.subtitle}>
        Your AI-powered coding assistant to help you code smarter and faster.
      </Text>

      <Image
        source={Robot}
        style={styles.robot}
        resizeMode="contain"
      />

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => navigation.navigate("SignUp")}
        >
          <Text style={styles.startText}>Start for free</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.loginText}>I already have an account</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.PRIMARY,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 70,
    justifyContent: "flex-start",
  },

  logo: {
    width: 180,
    height: 110,
    marginBottom: 10,
    marginTop: 10,
  },

  subtitle: {
    fontSize: 18,
    color: "#e5e7eb",
    textAlign: "center",
    marginBottom: 18,
    fontWeight: "500",
    letterSpacing: 0.2,
    lineHeight: 26,
    paddingHorizontal: 10,
  },

  robot: {
    width: 260,
    height: 260,
    marginTop: 8,
    marginBottom: 10,
    alignSelf: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },

  buttonsContainer: {
    position: "absolute",
    bottom: 36,
    width: "100%",
    paddingHorizontal: 24,
    alignItems: "center",
  },

  startButton: {
    width: "100%",
    paddingVertical: 16,
    backgroundColor: "#6366F1",
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 14,
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
  },

  startText: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "700",
    letterSpacing: 0.3,
  },

  loginButton: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#a5a5a5",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.07)",
  },

  loginText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
});
