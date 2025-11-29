import React from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../Colors/Colors";

// Helper component for syntax highlighting
const SyntaxHighlightedCode = ({ code }) => {
    const renderHighlightedCode = () => {
        const parts = [];
        let remaining = code;

        // Simple highlighting patterns
        const patterns = [
            { regex: /(print|def|class|if|else|elif|for|while|return|import|from|as|in|and|or|not|True|False|None)\b/, style: styles.keyword },
            { regex: /(["'])(?:(?=(\\?))\2.)*?\1/, style: styles.string },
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
                const nextMatch = remaining.search(/print|def|class|if|else|elif|for|while|return|import|from|as|in|and|or|not|True|False|None|["']|#|\d/);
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
    const { title, content } = route.params;

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{title}</Text>
                <TouchableOpacity style={styles.menuButton}>
                    <Ionicons name="ellipsis-vertical" size={24} color="white" />
                </TouchableOpacity>
            </View>

            {/* Content */}
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {content.sections.map((section, index) => (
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

                        {/* Additional Text */}
                        {section.additionalText && (
                            <Text style={styles.sectionText}>{section.additionalText}</Text>
                        )}

                        {/* Second Code Block */}
                        {section.examples2 && section.examples2.length > 0 && (
                            <View style={styles.examplesContainer}>
                                <Text style={styles.examplesTitle}>{section.examplesTitle2}</Text>
                                <View style={styles.codeBlock}>
                                    {section.examples2.map((example, idx) => (
                                        <View key={idx} style={styles.codeLine}>
                                            <Text style={styles.lineNumber}>{idx + 1}</Text>
                                            <SyntaxHighlightedCode code={example} />
                                        </View>
                                    ))}
                                </View>
                            </View>
                        )}

                        {/* Final Text */}
                        {section.finalText && (
                            <Text style={styles.sectionText}>{section.finalText}</Text>
                        )}
                    </View>
                ))}

                {/* Bottom Padding */}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Practice Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.practiceButton}
                    onPress={() => navigation.navigate("PracticeExercise", { lessonTitle: title })}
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
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    practiceButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
});
