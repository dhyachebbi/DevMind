import React, { useState, useContext, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ActivityIndicator } from "react-native";
import Robot from "../../images/Robot.png";
import GoogleIcon from "../../icons/Google Icon.png";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";
import { AuthContext } from "../context/AuthContext";
import { registerLocal, loginLocal } from "../services/api";

// --- IMPORTS GOOGLE ---
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { makeRedirectUri } from 'expo-auth-session';
WebBrowser.maybeCompleteAuthSession();

export default function SignUp({ navigation }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Utilise googleLogin ici aussi
  const { login, googleLogin } = useContext(AuthContext);

  // --- CONFIGURATION GOOGLE ---
  // --- CONFIGURATION GOOGLE ---
  // On laisse makeRedirectUri gérer le scheme automatiquement (exp:// en dev, devminde:// en build)
  const redirectUri = makeRedirectUri({
    useProxy: true,
  });

  console.log("Google Auth Redirect URI:", redirectUri);

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    redirectUri: redirectUri,
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const { id_token } = response.params;
      handleGoogleBackend(id_token);
    }
  }, [response]);

  const handleGoogleBackend = async (token) => {
    setLoading(true);
    try {
      // Pour Google, Login et Signup c'est souvent la même chose côté Firebase
      await googleLogin(token);
      navigation.navigate("Start");
    } catch (error) {
      setErrorMessage("Google SignUp Failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    setErrorMessage("");
    if (!username || !email || !password) {
      setErrorMessage("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      await registerLocal(email, password, username);
      const loginResponse = await loginLocal(email, password);
      await login(loginResponse.token, loginResponse.uid || email);
      navigation.navigate("Start");
    } catch (error) {
      setErrorMessage(error.error || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialAction = (provider) => {
    if (provider === "Google") {
      promptAsync();
    } else {
      setErrorMessage(`${provider} logic requires native build.`);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={22} color="#F3F3F3" />
      </TouchableOpacity>

      <Image source={Robot} style={styles.topImage} />

      <View style={styles.card}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput placeholder="jhon snow" style={styles.input} value={username} onChangeText={setUsername} />

        <Text style={styles.label}>Email Address</Text>
        <TextInput placeholder="john@gmail.com" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

        <Text style={styles.label}>Password</Text>
        <TextInput placeholder="●●●●●●●●" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />

        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}

        <TouchableOpacity style={styles.signupBtn} onPress={handleSignUp} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#F3F3F3" />
          ) : (
            <Text style={styles.signupText}>SignUp</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.orText}>Or</Text>

        <View style={styles.socialContainer}>
          {/* Bouton GOOGLE connecté */}
          <TouchableOpacity style={styles.socialBtn} onPress={() => handleSocialAction("Google")} disabled={!request}>
            <Image source={GoogleIcon} style={styles.socialIcon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn} onPress={() => handleSocialAction("Apple")}>
            <FontAwesome name="apple" size={28} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn} onPress={() => handleSocialAction("Facebook")}>
            <FontAwesome name="facebook" size={28} color="#1877F2" />
          </TouchableOpacity>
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
  // ... TON STYLE ORIGINAL RESTE ICI EXACTEMENT COMME AVANT ...
  container: { flex: 1, backgroundColor: Colors.PRIMARY, alignItems: "center" },
  backBtn: { backgroundColor: "#6366F1", width: 40, height: 40, borderRadius: 10, justifyContent: "center", alignItems: "center", position: "absolute", top: 60, left: 20, zIndex: 10 },
  topImage: { width: 190, height: 190, resizeMode: "contain", marginTop: 120 },
  card: { backgroundColor: "#fff", width: "100%", padding: 25, borderTopLeftRadius: 35, borderTopRightRadius: 35, marginTop: 20, flex: 1 },
  label: { marginTop: 15, color: "#000", fontSize: 14 },
  input: { width: "100%", backgroundColor: "#F3F3F3", padding: 12, borderRadius: 10, marginTop: 5, marginBottom: 10 },
  forgot: { textAlign: "right", marginVertical: 10, color: "#444" },
  signupBtn: { backgroundColor: "#6366F1", padding: 13, borderRadius: 10, marginTop: 10, alignItems: "center" },
  signupText: { color: "#F3F3F3", fontWeight: "bold", fontSize: 18 },
  orText: { textAlign: "center", marginVertical: 15, color: "#777", fontSize: 16 },
  socialContainer: { flexDirection: "row", justifyContent: "center", gap: 15, marginBottom: 20 },
  socialBtn: { backgroundColor: "#F3F3F3", width: 55, height: 55, borderRadius: 15, justifyContent: "center", alignItems: "center" },
  socialIcon: { width: 28, height: 28 },
  logintext: { textAlign: "center", color: "#000", marginTop: 10 },
  loginlink: { color: "#6366F1", fontWeight: "bold" },
  errorText: { color: "#FF3B30", fontSize: 13, marginTop: 8, textAlign: "center", backgroundColor: "#FFE5E5", padding: 10, borderRadius: 8 },
});