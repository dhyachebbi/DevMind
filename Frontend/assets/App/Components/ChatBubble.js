import React from "react";
import { View, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Colors from "../../Colors/Colors";

export default function ChatBubble() {
    const navigation = useNavigation();

    const handlePress = () => {
        navigation.navigate("ChatCodeScreen");
    };

    return (
        <TouchableOpacity style={styles.container} onPress={handlePress}>
            <View style={styles.bubble}>
                <Image
                    source={require("../../images/Devly.png")}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        bottom: 90, // Above the tab bar
        right: 20,
        zIndex: 1000, // Ensure it's on top
    },
    bubble: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: Colors.PRIMARY,
        justifyContent: "center",
        alignItems: "center",
        elevation: 5, // Android shadow
        shadowColor: "#000", // iOS shadow
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        borderWidth: 2,
        borderColor: "#6C63FF",
    },
    image: {
        width: 40,
        height: 40,
    },
});
