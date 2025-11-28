import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import Robot from "../../images/Robot.png";
import devMinde from "../../images/DevMinde-white.png"; 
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
    paddingHorizontal: 20,
    paddingTop: 80,
  },

  logo: {
    width: 200,
    height: 120,
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 17,
    color: "#ddd",
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 20,
  },

  robot: {
    width: 300,
    height: 300,
    marginTop: 10,
  },

  buttonsContainer: {
    position: "absolute",
    bottom: 40,
    width: "100%",
    paddingHorizontal: 20,
  },

  startButton: {
    width: "100%",
    paddingVertical: 16,
    backgroundColor: "#6366F1",
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },

  startText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  loginButton: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
  },

  loginText: {
    color: "#fff",
    fontSize: 16,
  },
});
