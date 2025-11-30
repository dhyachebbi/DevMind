import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Image,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";
import { sendSingleMessage, executeCode } from "../services/api";

export default function ChatCodeScreen({ navigation }) {
    const [activeTab, setActiveTab] = useState("chat"); // 'chat' or 'code'
    const [chatMessage, setChatMessage] = useState("");
    const [chatHistory, setChatHistory] = useState([
        { id: 1, sender: "bot", text: "Hello! I'm Devly. How can I help you code today?" },
    ]);
    const [code, setCode] = useState("// Write your code here\nconsole.log('Hello World');");
    const [output, setOutput] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (chatMessage.trim()) {
            const userMsgText = chatMessage;
            setChatMessage("");

            // Add user message immediately
            const newUserMsg = { id: Date.now(), sender: "user", text: userMsgText };
            setChatHistory((prev) => [...prev, newUserMsg]);
            setLoading(true);

            try {
                // Call API
                const response = await sendSingleMessage(userMsgText);

                // Add bot response
                const newBotMsg = {
                    id: Date.now() + 1,
                    sender: "bot",
                    text: response.ai_response.content,
                };
                setChatHistory((prev) => [...prev, newBotMsg]);
            } catch (error) {
                console.error("Chat error:", error);
                const errorMsg = {
                    id: Date.now() + 1,
                    sender: "bot",
                    text: "Sorry, I encountered an error. Please try again.",
                };
                setChatHistory((prev) => [...prev, errorMsg]);
            } finally {
                setLoading(false);
            }
        }
    };

    const handleRunCode = async () => {
        setOutput("Running...");
        try {
            // Default to javascript for the frontend editor
            const response = await executeCode(code, "javascript");
            setOutput(response.output);
        } catch (error) {
            console.error("Code execution error:", error);
            setOutput("Error: " + (error.message || "Failed to execute code"));
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Devly Assistant</Text>
                    <View style={{ width: 24 }} />
                </View>

                {/* Tab Selector */}
                <View style={styles.tabContainer}>
                    <TouchableOpacity
                        style={[styles.tabButton, activeTab === "chat" && styles.activeTabButton]}
                        onPress={() => setActiveTab("chat")}
                    >
                        <Text style={[styles.tabText, activeTab === "chat" && styles.activeTabText]}>Chat</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tabButton, activeTab === "code" && styles.activeTabButton]}
                        onPress={() => setActiveTab("code")}
                    >
                        <Text style={[styles.tabText, activeTab === "code" && styles.activeTabText]}>Code</Text>
                    </TouchableOpacity>
                </View>

                {/* Content Area */}
                <View style={styles.contentArea}>

                    {/* CHAT PANEL */}
                    {activeTab === "chat" && (
                        <View style={styles.panel}>
                            <ScrollView
                                style={styles.chatContainer}
                                contentContainerStyle={{ paddingBottom: 10 }}
                                showsVerticalScrollIndicator={true}
                            >
                                {chatHistory.map((msg) => (
                                    <View
                                        key={msg.id}
                                        style={[
                                            styles.messageBubble,
                                            msg.sender === "user" ? styles.userBubble : styles.botBubble,
                                        ]}
                                    >
                                        {msg.sender === "bot" && (
                                            <Image
                                                source={require("../../images/Devly.png")}
                                                style={styles.botAvatar}
                                            />
                                        )}
                                        <View
                                            style={[
                                                styles.messageContent,
                                                msg.sender === "user" ? styles.userMessageContent : styles.botMessageContent,
                                            ]}
                                        >
                                            <Text style={styles.messageText}>{msg.text}</Text>
                                        </View>
                                    </View>
                                ))}
                            </ScrollView>

                            {/* Chat Input */}
                            <View style={styles.inputContainer}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Ask Devly..."
                                    placeholderTextColor="#888"
                                    value={chatMessage}
                                    onChangeText={setChatMessage}
                                />
                                <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
                                    <Ionicons name="send" size={20} color="white" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}

                    {/* CODE EDITOR PANEL */}
                    {activeTab === "code" && (
                        <View style={styles.panel}>
                            <View style={styles.editorHeader}>
                                <Text style={styles.editorTitle}>Live Editor</Text>
                                <TouchableOpacity onPress={handleRunCode} style={styles.runButton}>
                                    <Ionicons name="play" size={16} color="white" />
                                    <Text style={styles.runButtonText}>Run</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.editorContainer}>
                                <TextInput
                                    style={styles.codeInput}
                                    multiline
                                    value={code}
                                    onChangeText={setCode}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                />
                            </View>

                            {/* Output Area */}
                            <View style={styles.outputContainer}>
                                <Text style={styles.outputLabel}>Output:</Text>
                                <Text style={styles.outputText}>{output}</Text>
                            </View>
                        </View>
                    )}

                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#121212",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingTop: 50, // Slightly increased for better safe area clearance
        backgroundColor: "#1E1E24",
        borderBottomWidth: 1,
        borderBottomColor: "#2B2B39",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "white",
        letterSpacing: 0.5,
    },
    backButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: "#2B2B39",
    },
    /* TAB STYLES - Segmented Control Look */
    tabContainer: {
        flexDirection: "row",
        backgroundColor: "#1E1E24",
        padding: 12,
        justifyContent: "center",
    },
    tabButton: {
        flex: 1,
        paddingVertical: 10,
        alignItems: "center",
        borderRadius: 25,
        marginHorizontal: 4,
        backgroundColor: "#2B2B39",
    },
    activeTabButton: {
        backgroundColor: Colors.PRIMARY,
    },
    tabText: {
        color: "#888",
        fontSize: 14,
        fontWeight: "600",
    },
    activeTabText: {
        color: "white",
        fontWeight: "bold",
    },
    /* CONTENT AREA */
    contentArea: {
        flex: 1,
    },
    panel: {
        flex: 1,
    },
    /* CHAT STYLES */
    chatContainer: {
        flex: 1,
        padding: 16,
    },
    messageBubble: {
        flexDirection: "row",
        marginBottom: 16,
        alignItems: "flex-end",
    },
    userBubble: {
        justifyContent: "flex-end",
    },
    botBubble: {
        justifyContent: "flex-start",
    },
    botAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        marginRight: 10,
        backgroundColor: "#2B2B39",
        borderWidth: 1,
        borderColor: "#333",
    },
    messageContent: {
        maxWidth: "75%",
        padding: 14,
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 1,
    },
    userMessageContent: {
        backgroundColor: Colors.PRIMARY,
        borderBottomRightRadius: 4,
    },
    botMessageContent: {
        backgroundColor: "#2B2B39",
        borderBottomLeftRadius: 4,
    },
    messageText: {
        color: "white",
        fontSize: 15,
        lineHeight: 22,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
        paddingBottom: 20, // Extra padding for bottom safe area
        backgroundColor: "#1E1E24",
        borderTopWidth: 1,
        borderTopColor: "#2B2B39",
    },
    input: {
        flex: 1,
        backgroundColor: "#121212",
        borderRadius: 24,
        paddingHorizontal: 20,
        paddingVertical: 12,
        color: "white",
        marginRight: 12,
        fontSize: 15,
        borderWidth: 1,
        borderColor: "#333",
    },
    sendButton: {
        backgroundColor: Colors.PRIMARY,
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: Colors.PRIMARY,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    /* EDITOR STYLES */
    editorHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: "#252526",
        borderBottomWidth: 1,
        borderBottomColor: "#333",
    },
    editorTitle: {
        color: "#ccc",
        fontSize: 14,
        fontWeight: "600",
        fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    },
    runButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#2E7D32", // Darker green
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 6,
    },
    runButtonText: {
        color: "white",
        fontSize: 13,
        fontWeight: "bold",
        marginLeft: 6,
    },
    editorContainer: {
        flex: 1,
        padding: 16,
        backgroundColor: "#1E1E1E",
    },
    codeInput: {
        flex: 1,
        color: "#E0E0E0",
        fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
        fontSize: 14,
        lineHeight: 20,
        textAlignVertical: "top",
    },
    outputContainer: {
        height: 180,
        backgroundColor: "#0F0F0F",
        borderTopWidth: 1,
        borderTopColor: "#333",
        padding: 16,
    },
    outputLabel: {
        color: "#666",
        fontSize: 12,
        marginBottom: 8,
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    outputText: {
        color: "#4CAF50",
        fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
        fontSize: 13,
        lineHeight: 18,
    },
});
