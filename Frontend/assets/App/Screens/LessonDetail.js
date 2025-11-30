import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";
import { generateLessonContent } from "../services/api";

// Helper component for syntax highlighting
const SyntaxHighlightedCode = ({ code }) => {
    const renderHighlightedCode = () => {
        const parts = [];
        let remaining = code;

        // Simple highlighting patterns
        const patterns = [
            { regex: /(print|def|class|if|else|elif|for|while|return|import|from|as|in|and|or|not|True|False|None)\b/, style: styles.keyword },
            { regex: /([\"'])(?:(?=(\\?))\2.)*?\1/, style: styles.string },
            { regex: /#.*/, style: styles.comment },
            { regex: /\b\d+\b/, style: styles.number },
        ];

        while (remaining.length > 0) {
            let matched = false;

            for (const pattern of patterns) {
                const match = remaining.match(pattern.regex);
                if (match && match.index === 0) {
                    parts.push(
                        <Text key={parts.length} style={pattern.style}>
                            {match[0]}
                        </Text>
                    );
                    remaining = remaining.slice(match[0].length);
                    matched = true;
                    break;
                }
            }

            if (!matched) {
                const nextMatch = remaining.search(/print|def|class|if|else|elif|for|while|return|import|from|as|in|and|or|not|True|False|None|[\"']|#|\d/);
                const text = nextMatch === -1 ? remaining : remaining.slice(0, nextMatch);
                if (text) {
                    parts.push(
                        <Text key={parts.length} style={styles.codeText}>
                            {text}
                        </Text>
                    );
                }
                remaining = nextMatch === -1 ? '' : remaining.slice(nextMatch);
            }
        }

        return parts;
    };

    return <Text style={styles.codeText}>{renderHighlightedCode()}</Text>;
};

export default function LessonDetail({ route, navigation }) {
    const { title, content, exercises, lesson } = route.params;

    const [lessonData, setLessonData] = useState(lesson);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Check if lesson has content, if not, generate it
        if (lesson && !lesson.content) {
            generateContent();
        }
    }, []);

    const generateContent = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await generateLessonContent(
                lesson.lesson_id,
                lesson.title,
                route.params.moduleTitle || "Module",
                route.params.language || "Python"
            );

            // Update with generated data
            setLessonData(response.lesson_data);
        } catch (err) {
            console.error("Error generating lesson:", err);
            setError("Failed to generate lesson content. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#5B5FED" />
                    <Text style={styles.loadingText}>Generating lesson content...</Text>
                    <Text style={styles.loadingSubtext}>This may take 10-15 seconds</Text>
                </View>
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.errorContainer}>
                    <Ionicons name="alert-circle" size={64} color="#FF6B6B" />
                    <Text style={styles.errorText}>{error}</Text>
                    <TouchableOpacity style={styles.retryButton} onPress={generateContent}>
                        <Text style={styles.retryButtonText}>Retry</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    // Use generated lessonData if available, otherwise fallback to original props
    const displayTitle = lessonData?.title || title;
    const displayContent = lessonData?.content || content;
    const displayExercises = lessonData?.exercises || exercises;

    return (
        <SafeAreaView style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{displayTitle}</Text>
                <TouchableOpacity style={styles.menuButton}>
                    <Ionicons name="ellipsis-vertical" size={24} color="white" />
                </TouchableOpacity>
            </View>

            {/* Content */}
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Display generated markdown content */}
                {typeof displayContent === 'string' ? (
                    <View style={styles.section}>
                        <Text style={styles.sectionText}>{displayContent}</Text>
                    </View>
                ) : displayContent?.content ? (
                    <View style={styles.section}>
                        <Text style={styles.sectionText}>{displayContent.content}</Text>
                    </View>
                ) : displayContent?.sections ? (
                    // Fallback to original sections format
                    displayContent.sections.map((section, index) => (
                        <View key={index} style={styles.section}>
                            <Text style={styles.sectionTitle}>{section.title}</Text>
                            <Text style={styles.sectionText}>{section.text}</Text>

                            {/* Code Examples */}
                            {section.examples && section.examples.length > 0 && (
                                <View style={styles.examplesContainer}>
                                    <Text style={styles.examplesTitle}>{section.examplesTitle}</Text>
                                    <View style={styles.codeBlock}>
                                        {section.examples.map((example, idx) => (
                                            <View key={idx} style={styles.codeLine}>
                                                <Text style={styles.lineNumber}>{idx + 1}</Text>
                                                <SyntaxHighlightedCode code={example} />
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            )}
                        </View>
                    ))
                ) : (
                    <View style={styles.section}>
                        <Text style={styles.sectionText}>No content available</Text>
                    </View>
                )}

                {/* Bottom Padding */}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Practice Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.practiceButton}
                    onPress={() => navigation.navigate("PracticeExercise", {
                        lessonTitle: displayTitle,
                        exerciseData: displayExercises && displayExercises.length > 0 ? displayExercises : null
                    })}
                >
                    <Text style={styles.practiceButtonText}>Start practicing</Text>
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
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingTop: 50,
        backgroundColor: "#1E1E24",
        borderBottomWidth: 1,
        borderBottomColor: "#2B2B39",
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "white",
        flex: 1,
        textAlign: "center",
        marginHorizontal: 16,
    },
    backButton: {
        padding: 4,
    },
    menuButton: {
        padding: 4,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    section: {
        marginTop: 24,
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: "bold",
        color: "white",
        marginBottom: 12,
    },
    sectionText: {
        fontSize: 15,
        color: "#D0D0D0",
        lineHeight: 24,
        marginBottom: 16,
    },
    examplesContainer: {
        marginVertical: 16,
    },
    examplesTitle: {
        fontSize: 15,
        color: "#D0D0D0",
        marginBottom: 12,
    },
    codeBlock: {
        backgroundColor: "#1E1E1E",
        borderRadius: 8,
        padding: 12,
        borderWidth: 1,
        borderColor: "#2B2B39",
    },
    codeLine: {
        flexDirection: "row",
        marginBottom: 4,
    },
    lineNumber: {
        color: "#666",
        fontSize: 13,
        fontFamily: "monospace",
        width: 30,
        textAlign: "right",
        marginRight: 12,
    },
    codeText: {
        color: "#E0E0E0",
        fontSize: 13,
        fontFamily: "monospace",
        flex: 1,
    },
    // Syntax highlighting colors
    keyword: {
        color: "#C586C0", // Purple for keywords
        fontSize: 13,
        fontFamily: "monospace",
    },
    string: {
        color: "#CE9178", // Orange for strings
        fontSize: 13,
        fontFamily: "monospace",
    },
    comment: {
        color: "#6A9955", // Green for comments
        fontSize: 13,
        fontFamily: "monospace",
    },
    number: {
        color: "#B5CEA8", // Light green for numbers
        fontSize: 13,
        fontFamily: "monospace",
    },
    footer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        backgroundColor: "#121212",
        borderTopWidth: 1,
        borderTopColor: "#2B2B39",
    },
    practiceButton: {
        backgroundColor: "#5B5FED",
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 20,
        marginHorizontal: 20,
    },
    practiceButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#121212",
    },
    loadingText: {
        color: "white",
        fontSize: 18,
        fontWeight: "600",
        marginTop: 20,
    },
    loadingSubtext: {
        color: "#888",
        fontSize: 14,
        marginTop: 8,
    },
    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#121212",
        padding: 20,
    },
    errorText: {
        color: "#FF6B6B",
        fontSize: 16,
        textAlign: "center",
        marginTop: 20,
        marginBottom: 30,
    },
    retryButton: {
        backgroundColor: "#5B5FED",
        paddingHorizontal: 32,
        paddingVertical: 12,
        borderRadius: 8,
    },
    retryButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
});
