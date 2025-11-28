import React from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from "react-native";
import Robot from "../../images/Robot.png";
import  GoogleIcon from "../../icons/Google Icon.png";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";

export default function SignUp({ navigation }) {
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
        
        <Text style={styles.label}>Full Name</Text>
        <TextInput placeholder="jhon snow" style={styles.input} />

        <Text style={styles.label}>Email Address</Text>
        <TextInput placeholder="john@gmail.com" style={styles.input} />

        <Text style={styles.label}>Password</Text>
        <TextInput placeholder="●●●●●●●●" secureTextEntry style={styles.input} />

        <TouchableOpacity style={styles.signupBtn} onPress={() => navigation.navigate("Start")}>
          <Text style={styles.signupText}>SignUp</Text>
        </TouchableOpacity>

        <Text style={styles.orText}>Or</Text>

        <View style={styles.socialContainer}>
          <View style={styles.socialBtn}><Image source={GoogleIcon} style={styles.socialIcon} /></View>
          <View style={styles.socialBtn}><FontAwesome name="apple" size={28} /></View>
          <View style={styles.socialBtn}><FontAwesome name="facebook" size={28} color="#1877F2" /></View>
        </View>

        <Text style={styles.logintext}>
          Already have an account?
          <Text style={styles.loginlink} onPress={() => navigation.navigate("Login")}>  Login</Text>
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
   },

  backBtn: {
    backgroundColor: "#6366F1",
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: 60,
    left: 20,
    zIndex: 10,
  },

  topImage: {
    width: 190,
    height: 190,
    resizeMode: "contain",
    marginTop: 120,
  },

  card: {
    backgroundColor: "#fff",
    width: "100%",
    padding: 25,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: 20,
    flex: 1,
  },

  label: {
    marginTop: 15,
    color: "#000",
    fontSize: 14,
  },

  input: {
    width: "100%",
    backgroundColor: "#F3F3F3",
    padding: 12,
    borderRadius: 10,
    marginTop: 5,
    marginBottom: 10,

  },

  forgot: {
    textAlign: "right",
    marginVertical: 10,
    color: "#444",
  },

  signupBtn: {
    backgroundColor: "#6366F1",
    padding: 13,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },

  signupText: {
    color: "#F3F3F3",
    fontWeight: "bold",
    fontSize: 18,
  },

  orText: {
    textAlign: "center",
    marginVertical: 15,
    color: "#777",
    fontSize: 16,
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginBottom: 20,
  },

  socialBtn: {
    backgroundColor: "#F3F3F3",
    width: 55,
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  socialIcon: {
    width: 28,
    height: 28,
  },

  logintext: {
    textAlign: "center",
    color: "#000",
    marginTop: 10,
  },

  loginlink: {
    color: "#6366F1",
    fontWeight: "bold",
  },
});
