import React, { useState, useContext, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ActivityIndicator } from "react-native";
import Robot from "../../images/Robot.png";
import GoogleIcon from "../../icons/Google Icon.png";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";
import { AuthContext } from "../context/AuthContext";
import { loginLocal } from "../services/api";

// --- IMPORTS GOOGLE ---
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { makeRedirectUri } from 'expo-auth-session';

// Nécessaire pour fermer la fenêtre web après connexion
WebBrowser.maybeCompleteAuthSession();

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // On récupère googleLogin du context
  const { login, googleLogin } = useContext(AuthContext);




  // --- 2. CONFIGURATION GOOGLE ---
  // On force l'URL du proxy Expo car la génération automatique échoue parfois (donne exp:// au lieu de https://)
  const redirectUri = "https://auth.expo.io/@mohamed-dhiab/devminde";

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    redirectUri: redirectUri,
  });

  useEffect(() => {
    if (request) {
      console.log("📢 URL DE REDIRECTION A AJOUTER DANS GOOGLE CONSOLE :", redirectUri);
    }
  }, [request]);

  // --- GESTION REPONSE GOOGLE ---
  useEffect(() => {
    if (response?.type === 'success') {
      const { id_token } = response.params;
      handleGoogleBackend(id_token);
    } else if (response?.type === 'error') {
      setErrorMessage("Erreur de connexion Google (Vérifiez l'URL autorisée)");
    }
  }, [response]);

  const handleGoogleBackend = async (token) => {
    setLoading(true);
    setErrorMessage("");
    try {
      await googleLogin(token);
      navigation.navigate("Start");
    } catch (error) {
      console.log(error);
      setErrorMessage("Échec connexion Backend. Vérifiez les logs serveur.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setErrorMessage("");
    if (!email || !password) {
      setErrorMessage("Veuillez remplir tous les champs");
      return;
    }
    setLoading(true);
    try {
      const response = await loginLocal(email, password);
      await login(response.token, response.uid || email);
      navigation.navigate("Start");
    } catch (error) {
      setErrorMessage(error.error || "Identifiants incorrects.");
    } finally {
      setLoading(false);
    }
  };

  // Gestion du clic sur les boutons sociaux
  const handleSocialAction = (provider) => {
    if (provider === "Google") {
      if (!request) {
        setErrorMessage("Chargement Google en cours... Réessayez.");
        return;
      }
      promptAsync();
    } else {
      setErrorMessage(`${provider} n'est pas disponible en mode Expo Go.`);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={22} color="#F3F3F3" />
      </TouchableOpacity>

      <Image source={Robot} style={styles.topImage} />

      <View style={styles.card}>
        <Text style={styles.label}>Adresse Email</Text>
        <TextInput
          placeholder="john@gmail.com"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Mot de passe</Text>
        <TextInput
          placeholder="●●●●●●●●"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}

        <TouchableOpacity>
          <Text style={styles.forgot}>Mot de passe oublié ?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#F3F3F3" />
          ) : (
            <Text style={styles.loginText}>Se connecter</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.orText}>Ou</Text>

        <View style={styles.socialContainer}>
          {/* Bouton GOOGLE */}
          <TouchableOpacity
            style={[styles.socialBtn, !request && { opacity: 0.5 }]}
            onPress={() => handleSocialAction("Google")}
            disabled={!request}
          >
            <Image source={GoogleIcon} style={styles.socialIcon} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn} onPress={() => handleSocialAction("Apple")}>
            <FontAwesome name="apple" size={28} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn} onPress={() => handleSocialAction("Facebook")}>
            <FontAwesome name="facebook" size={28} color="#1877F2" />
          </TouchableOpacity>
        </View>

        <Text style={styles.signupText}>
          Pas encore de compte ?
          <Text style={styles.signupLink} onPress={() => navigation.navigate("SignUp")}>  S'inscrire</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.PRIMARY, alignItems: "center" },
  backBtn: { backgroundColor: "#6366F1", width: 40, height: 40, borderRadius: 10, justifyContent: "center", alignItems: "center", position: "absolute", top: 60, left: 20, zIndex: 10 },
  topImage: { width: 280, height: 280, resizeMode: "contain", marginTop: 120 },
  card: { backgroundColor: "#fff", width: "100%", padding: 25, borderTopLeftRadius: 35, borderTopRightRadius: 35, marginTop: 20, flex: 1 },
  label: { marginTop: 15, color: "#000", fontSize: 14 },
  input: { width: "100%", backgroundColor: "#F3F3F3", padding: 12, borderRadius: 10, marginTop: 5 },
  forgot: { textAlign: "right", marginVertical: 10, color: "#444" },
  loginBtn: { backgroundColor: "#6366F1", padding: 13, borderRadius: 10, marginTop: 10, alignItems: "center" },
  loginText: { color: "#F3F3F3", fontWeight: "bold", fontSize: 18 },
  orText: { textAlign: "center", marginVertical: 15, color: "#777", fontSize: 16 },
  socialContainer: { flexDirection: "row", justifyContent: "center", gap: 15, marginBottom: 20 },
  socialBtn: { backgroundColor: "#F3F3F3", width: 55, height: 55, borderRadius: 15, justifyContent: "center", alignItems: "center" },
  socialIcon: { width: 28, height: 28 },
  signupText: { textAlign: "center", color: "#000", marginTop: 10 },
  signupLink: { color: "#6366F1", fontWeight: "bold" },
  errorText: { color: "#FF3B30", fontSize: 13, marginTop: 8, textAlign: "center", backgroundColor: "#FFE5E5", padding: 10, borderRadius: 8 },
});