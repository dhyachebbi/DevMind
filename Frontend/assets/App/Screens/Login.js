import React from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from "react-native";
import Robot from "../../images/Robot.png";
import  GoogleIcon from "../../icons/Google Icon.png";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";

export default function Login({ navigation }) {
  return (
    <View style={styles.container}>
      
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={22} color="#F3F3F3" />
      </TouchableOpacity>

      <Image 
        source={Robot}
        style={styles.topImage}
      />

      <View style={styles.card}>
        
        <Text style={styles.label}>Email Address</Text>
        <TextInput placeholder="john@gmail.com" style={styles.input} />

        <Text style={styles.label}>Password</Text>
        <TextInput placeholder="●●●●●●●●" secureTextEntry style={styles.input} />

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginBtn} onPress={() => navigation.navigate("Start")}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.orText}>Or</Text>

        <View style={styles.socialContainer}>
          <View style={styles.socialBtn}><Image source={GoogleIcon} style={styles.socialIcon} /></View>
          <View style={styles.socialBtn}><FontAwesome name="apple" size={28} /></View>
          <View style={styles.socialBtn}><FontAwesome name="facebook" size={28} color="#1877F2" /></View>
        </View>

        <Text style={styles.signupText}>
          Don't have an account?
          <Text style={styles.signupLink} onPress={() => navigation.navigate("SignUp")}>  Sign Up</Text>
        </Text>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.PRIMARY,
    alignItems: "center",
    justifyContent: "flex-start",
  },

  backBtn: {
    backgroundColor: "#6366F1",
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: 54,
    left: 18,
    zIndex: 10,
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
  },

  topImage: {
    width: 220,
    height: 220,
    resizeMode: "contain",
    marginTop: 100,
    marginBottom: 10,
    alignSelf: "center",
  },

  card: {
    backgroundColor: "#fff",
    width: "100%",
    padding: 26,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: 10,
    flex: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },

  label: {
    marginTop: 13,
    color: "#222",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 2,
  },

  input: {
    width: "100%",
    backgroundColor: "#F3F3F3",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginTop: 4,
    fontSize: 15,
    color: "#222",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },

  forgot: {
    textAlign: "right",
    marginVertical: 10,
    color: "#6366F1",
    fontWeight: "500",
    fontSize: 14,
  },

  loginBtn: {
    backgroundColor: "#6366F1",
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 12,
    alignItems: "center",
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },

  loginText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
    letterSpacing: 0.2,
  },

  orText: {
    textAlign: "center",
    marginVertical: 13,
    color: "#888",
    fontSize: 15,
    fontWeight: "500",
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 18,
  },

  socialBtn: {
    backgroundColor: "#F3F3F3",
    width: 52,
    height: 52,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 7,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 1,
  },

  socialIcon: {
    width: 26,
    height: 26,
  },

  signupText: {
    textAlign: "center",
    color: "#222",
    marginTop: 12,
    fontSize: 15,
  },

  signupLink: {
    color: "#6366F1",
    fontWeight: "bold",
    fontSize: 15,
  },
});
