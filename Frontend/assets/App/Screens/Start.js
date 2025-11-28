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
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#AAAAAA",
    textAlign: "center",
    marginBottom: 80,
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 40,
  },
  button: {
    width: "100%",
    paddingVertical: 16,
    backgroundColor: "#6366F1",
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
    position: 'absolute',
    bottom: 40,
    
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
