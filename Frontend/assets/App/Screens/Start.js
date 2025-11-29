import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Robot from "../../images/Robot.png";
import Colors from "../../Colors/Colors";


export default function Start({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>
        We're here to help you build the ideal study plan! A few quick questions will guide us.
      </Text>
      <Image
        source={Robot}
        style={styles.image}
        resizeMode="contain"
      />
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("HearAbout")}>
        <Text style={styles.buttonText}>Start my journey</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.PRIMARY,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 250,
  },
  title: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "800",
    marginBottom: 8,
    letterSpacing: 0.3,
    alignSelf: "center",
  },
  subtitle: {
    fontSize: 17,
    color: "#e5e7eb",
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "500",
    lineHeight: 25,
    paddingHorizontal: 8,
  },
  image: {
    width: 220,
    height: 220,
    marginBottom: 30,
    alignSelf: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },
  button: {
    width: "100%",
    paddingVertical: 16,
    backgroundColor: "#6366F1",
    borderRadius: 14,
    alignItems: "center",
    position: 'absolute',
    bottom: 40,
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
});
