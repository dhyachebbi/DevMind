import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PracticeExercise({ route, navigation }) {
    const { lessonTitle } = route.params;
    const [answer, setAnswer] = useState("");
    const [showHint, setShowHint] = useState(false);
    const [isExpanded, setIsExpanded] = useState(true);

    // Sample exercise data
    const exercise = {
        title: "Simply integer",
        description: "Enter an example of an int object without any extra characters. Note that you don't need to create a variable.",
        hint: "Just type a number like 42 or 123",
        inputLabel: "Enter a short text",
        stats: {
            learners: 30964,
            lastCompletion: "20 minutes ago",
        },
    };

    const handleSubmit = () => {
        // Handle answer submission
        console.log("Answer submitted:", answer);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>

                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: "30%" }]} />
                    </View>
                </View>

                <TouchableOpacity style={styles.menuButton}>
                    <Ionicons name="book-outline" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuButton}>
                    <Ionicons name="ellipsis-vertical" size={24} color="white" />
                </TouchableOpacity>
            </View>

            {/* Content */}
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Exercise Title */}
                <TouchableOpacity
                    style={styles.titleContainer}
                    onPress={() => setIsExpanded(!isExpanded)}
                >
                    <Text style={styles.exerciseTitle}>{exercise.title}</Text>
                    <Ionicons
                        name={isExpanded ? "chevron-up" : "chevron-down"}
                        size={20}
                        color="white"
                    />
                </TouchableOpacity>

                {isExpanded && (
                    <>
                        {/* Description */}
                        <Text style={styles.description}>{exercise.description}</Text>

                        {/* Hint Button */}
                        <TouchableOpacity
                            style={styles.hintButton}
                            onPress={() => setShowHint(!showHint)}
                        >
                            <Text style={styles.hintButtonText}>See hint</Text>
                        </TouchableOpacity>

                        {/* Show Hint */}
                        {showHint && (
                            <View style={styles.hintContainer}>
                                <Text style={styles.hintText}>{exercise.hint}</Text>
                            </View>
                        )}

                        {/* Input Label */}
                        <Text style={styles.inputLabel}>{exercise.inputLabel}</Text>

                        {/* Answer Input */}
                        <TextInput
                            style={styles.input}
                            placeholder="Type your answer here..."
                            placeholderTextColor="#666"
                            value={answer}
                            onChangeText={setAnswer}
                            multiline
                        />

                        {/* Stats */}
                        <Text style={styles.stats}>
                            {exercise.stats.learners.toLocaleString()} learners solved this problem. Latest completion was {exercise.stats.lastCompletion}.
                        </Text>
                    </>
                )}
            </ScrollView>

            {/* Submit Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.submitButton, !answer.trim() && styles.submitButtonDisabled]}
                    onPress={handleSubmit}
                    disabled={!answer.trim()}
                >
                    <Text style={styles.submitButtonText}>Send</Text>
                </TouchableOpacity>
            </View>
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
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingTop: 50,
        backgroundColor: "#1E1E24",
        borderBottomWidth: 1,
        borderBottomColor: "#2B2B39",
    },
    backButton: {
        padding: 4,
        marginRight: 12,
    },
    progressContainer: {
        flex: 1,
        marginRight: 12,
    },
    progressBar: {
        height: 4,
        backgroundColor: "#2B2B39",
        borderRadius: 2,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#5B5FED",
    },
    menuButton: {
        padding: 4,
        marginLeft: 8,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    titleContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 20,
    },
    exerciseTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "white",
        flex: 1,
    },
    description: {
        fontSize: 15,
        color: "#D0D0D0",
        lineHeight: 24,
        marginBottom: 20,
    },
    hintButton: {
        alignSelf: "flex-start",
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#444",
        backgroundColor: "#1E1E24",
        marginBottom: 20,
    },
    hintButtonText: {
        color: "#888",
        fontSize: 14,
    },
    hintContainer: {
        backgroundColor: "#1E1E24",
        padding: 16,
        borderRadius: 8,
        marginBottom: 20,
        borderLeftWidth: 3,
        borderLeftColor: "#5B5FED",
    },
    hintText: {
        color: "#D0D0D0",
        fontSize: 14,
        lineHeight: 20,
    },
    inputLabel: {
        fontSize: 15,
        color: "#D0D0D0",
        marginBottom: 12,
    },
    input: {
        backgroundColor: "#1E1E24",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#2B2B39",
        padding: 16,
        color: "white",
        fontSize: 15,
        minHeight: 120,
        textAlignVertical: "top",
        marginBottom: 20,
    },
    stats: {
        fontSize: 12,
        color: "#666",
        lineHeight: 18,
        marginBottom: 20,
    },
    footer: {
        padding: 16,
        backgroundColor: "#121212",
        borderTopWidth: 1,
        borderTopColor: "#2B2B39",
    },
    submitButton: {
        backgroundColor: "#5B5FED",
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    submitButtonDisabled: {
        backgroundColor: "#2B2B39",
    },
    submitButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
});
