import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getRecommendation } from "../services/api";

export default function PracticeExercise({ route, navigation }) {
    const { lessonTitle, exerciseData } = route.params;

    // Ensure exerciseData is an array
    const exercises = Array.isArray(exerciseData) ? exerciseData : [exerciseData];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentExercise, setCurrentExercise] = useState(exercises[0]);

    // State for different input types
    const [textAnswer, setTextAnswer] = useState("");
    const [selectedOption, setSelectedOption] = useState(null);
    const [fillGapsAnswers, setFillGapsAnswers] = useState({});

    // Feedback state
    const [isCorrect, setIsCorrect] = useState(null); // null, true, false
    const [showFeedback, setShowFeedback] = useState(false);

    // ML Recommendation state
    const [recommendation, setRecommendation] = useState(null);
    const [startTime, setStartTime] = useState(Date.now());
    const [attemptCount, setAttemptCount] = useState(1);

    useEffect(() => {
        setCurrentExercise(exercises[currentIndex]);
        resetState();
        setStartTime(Date.now()); // Reset timer for new exercise
    }, [currentIndex]);

    const resetState = () => {
        setTextAnswer("");
        setSelectedOption(null);
        setFillGapsAnswers({});
        setIsCorrect(null);
        setShowFeedback(false);
        setRecommendation(null);
        setAttemptCount(1);
    };

    const handleCheck = () => {
        let correct = false;

        switch (currentExercise.type) {
            case 'mcq':
                correct = selectedOption === currentExercise.correct;
                break;
            case 'input':
                correct = textAnswer.trim() === currentExercise.correct_answer;
                break;
            case 'fill_gaps':
                // Check if all gaps are filled correctly
                const gapIndices = Object.keys(fillGapsAnswers);
                if (gapIndices.length !== currentExercise.correct_order.length) {
                    correct = false;
                } else {
                    correct = gapIndices.every(index =>
                        fillGapsAnswers[index] === currentExercise.correct_order[parseInt(index)]
                    );
                }
                break;
            case 'code':
                // Stricter validation for code
                // 1. Remove starter code to check only user input
                const cleanAnswer = textAnswer.replace(currentExercise.starter_code || "", "").trim();

                // 2. Check minimum length of ADDED code (e.g., 10 chars)
                const hasContent = cleanAnswer.length > 10;

                // 3. Basic syntax check (must contain common code characters like (, {, =, ;, or keywords)
                // This is a heuristic since we can't run the code
                const hasCodeSyntax = /[\(\{\=\;\[\.]|print|console|return|var|let|const|def|class|import/.test(cleanAnswer);

                correct = hasContent && hasCodeSyntax;
                break;
            default:
                correct = true;
        }

        setIsCorrect(correct);
        setShowFeedback(true);

        // If incorrect, increment attempt count
        if (!correct) {
            setAttemptCount(prev => prev + 1);
        } else {
            // If correct, fetch ML recommendation
            fetchRecommendation(correct);
        }
    };

    const fetchRecommendation = async (wasCorrect) => {
        try {
            const timeSpent = Math.floor((Date.now() - startTime) / 1000); // seconds
            const score = wasCorrect ? 100 / attemptCount : 0; // Penalize multiple attempts

            const performanceData = {
                subject: currentExercise.subject || lessonTitle.split(' ')[0].toLowerCase() || "python",
                exercise_id: currentExercise.title || `ex_${currentIndex}`,
                score: score,
                time_spent_sec: Math.max(timeSpent, 5), // Minimum 5 seconds
                attempts: attemptCount
            };

            const result = await getRecommendation(performanceData);
            setRecommendation(result);
        } catch (error) {
            console.error('Failed to fetch recommendation:', error);
            // Silently fail - recommendation is optional
        }
    };

    const handleContinue = () => {
        if (currentIndex < exercises.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            navigation.goBack();
        }
    };

    const handleJumpToLevel = (targetLevel) => {
        // Find the first exercise with the target difficulty
        // that is AFTER the current index (to avoid going back, unless we want to?)
        // Or just find ANY exercise with that difficulty?
        // Let's find the first one in the list that matches.
        const targetIndex = exercises.findIndex(ex => ex.difficulty === targetLevel);

        if (targetIndex !== -1) {
            setCurrentIndex(targetIndex);
        } else {
            // Fallback if no specific level found (shouldn't happen with new seed)
            handleContinue();
        }
    };

    // Calculate progress: starts at currentIndex/total, adds 1/total if correct
    const progressPercent = ((currentIndex + (isCorrect ? 1 : 0)) / exercises.length) * 100;

    // --- RENDERERS ---

    const renderMCQ = () => (
        <View style={styles.optionsContainer}>
            {currentExercise.options.map((option, index) => (
                <TouchableOpacity
                    key={index}
                    style={[
                        styles.optionButton,
                        selectedOption === index && styles.optionSelected,
                        showFeedback && index === currentExercise.correct && styles.optionCorrect,
                        showFeedback && selectedOption === index && selectedOption !== currentExercise.correct && styles.optionWrong
                    ]}
                    onPress={() => !showFeedback && setSelectedOption(index)}
                    disabled={showFeedback}
                >
                    <View style={[
                        styles.radioCircle,
                        selectedOption === index && styles.radioSelected
                    ]} />
                    <Text style={styles.optionText}>{option}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );

    const renderInput = () => (
        <TextInput
            style={styles.input}
            placeholder="Type your answer here..."
            placeholderTextColor="#666"
            value={textAnswer}
            onChangeText={setTextAnswer}
            keyboardType={currentExercise.input_type === 'number' ? 'numeric' : 'default'}
            editable={!showFeedback}
        />
    );

    const renderCode = () => (
        <View>
            <Text style={styles.codeLabel}>Code Editor</Text>
            <TextInput
                style={[styles.input, styles.codeInput]}
                value={textAnswer || currentExercise.starter_code}
                onChangeText={setTextAnswer}
                multiline
                autoCapitalize="none"
                autoCorrect={false}
                editable={!showFeedback}
            />
        </View>
    );

    const renderFillGaps = () => {
        let gapCounter = 0;

        return (
            <View>
                <View style={styles.codeContainer}>
                    <Text style={styles.codeText}>
                        {currentExercise.code_parts.map((part, index) => {
                            if (part === "gap") {
                                const currentGapIndex = gapCounter++;
                                const filledWord = fillGapsAnswers[currentGapIndex];

                                return (
                                    <Text
                                        key={index}
                                        style={[
                                            styles.gapPlaceholder,
                                            filledWord && styles.gapFilled
                                        ]}
                                    >
                                        {filledWord || "____"}
                                    </Text>
                                );
                            }
                            return <Text key={index}>{part}</Text>;
                        })}
                    </Text>
                </View>

                <View style={styles.wordBank}>
                    {currentExercise.options.map((word, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.wordButton,
                                Object.values(fillGapsAnswers).includes(word) && styles.wordUsed
                            ]}
                            onPress={() => {
                                if (!showFeedback) {
                                    // Find first empty gap
                                    const nextGapIndex = Object.keys(fillGapsAnswers).length;
                                    if (nextGapIndex < currentExercise.correct_order.length) {
                                        setFillGapsAnswers({
                                            ...fillGapsAnswers,
                                            [nextGapIndex]: word
                                        });
                                    }
                                }
                            }}
                            disabled={showFeedback || Object.values(fillGapsAnswers).includes(word)}
                        >
                            <Text style={styles.wordText}>{word}</Text>
                        </TouchableOpacity>
                    ))}
                    <TouchableOpacity
                        onPress={() => setFillGapsAnswers({})}
                        style={styles.resetButton}
                    >
                        <Text style={styles.resetText}>Reset</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>

                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="close" size={24} color="white" />
                    </TouchableOpacity>

                    <View style={styles.progressContainer}>
                        <View style={styles.progressBar}>
                            <View style={[
                                styles.progressFill,
                                { width: `${progressPercent}%` }
                            ]} />
                        </View>
                    </View>
                </View>

                <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 100 }}>
                    <Text style={styles.title}>{currentExercise.title}</Text>
                    <Text style={styles.description}>{currentExercise.description}</Text>

                    {currentExercise.question && (
                        <Text style={styles.questionText}>{currentExercise.question}</Text>
                    )}

                    {currentExercise.type === 'mcq' && renderMCQ()}
                    {currentExercise.type === 'input' && renderInput()}
                    {currentExercise.type === 'code' && renderCode()}
                    {currentExercise.type === 'fill_gaps' && renderFillGaps()}

                </ScrollView>

                {/* Footer / Feedback */}
                <View style={[
                    styles.footer,
                    showFeedback && (isCorrect ? styles.footerCorrect : styles.footerWrong)
                ]}>
                    {showFeedback ? (
                        <View style={styles.feedbackContainer}>
                            <View style={styles.feedbackHeader}>
                                <Ionicons
                                    name={isCorrect ? "checkmark-circle" : "close-circle"}
                                    size={32}
                                    color={isCorrect ? "#4ADE80" : "#FF6B6B"}
                                />
                                <Text style={styles.feedbackTitle}>
                                    {isCorrect ? "You're absolutely correct!" : "Not quite right"}
                                </Text>
                            </View>

                            {!isCorrect && (
                                <View style={styles.solutionContainer}>
                                    <Text style={styles.solutionLabel}>Solution:</Text>
                                    <Text style={styles.solutionText}>
                                        {currentExercise.solution || currentExercise.correct_answer || "Check the hint!"}
                                    </Text>
                                </View>
                            )}

                            {/* ML Recommendation Display (only when correct) */}
                            {isCorrect && recommendation && (
                                <View style={styles.recommendationCard}>
                                    <View style={styles.recommendationHeader}>
                                        <Ionicons name="bulb-outline" size={20} color="#FFA500" />
                                        <Text style={styles.recommendationTitle}>Prochain Défi</Text>
                                    </View>
                                    <Text style={styles.recommendationText}>
                                        {recommendation.explanation}
                                    </Text>
                                    <View style={styles.difficultyBadge}>
                                        <Text style={styles.difficultyText}>
                                            Recommandé : Niveau {recommendation.recommended_difficulty}
                                        </Text>
                                    </View>

                                    <TouchableOpacity
                                        style={styles.jumpButton}
                                        onPress={() => handleJumpToLevel(recommendation.recommended_difficulty)}
                                    >
                                        <Text style={styles.jumpButtonText}>
                                            Passer au Niveau {recommendation.recommended_difficulty}
                                        </Text>
                                        <Ionicons name="arrow-forward" size={16} color="white" />
                                    </TouchableOpacity>
                                </View>
                            )}

                            <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                                <Text style={styles.continueButtonText}>Continue</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <TouchableOpacity
                            style={[
                                styles.checkButton,
                                // Disable if no input
                                (currentExercise.type === 'input' && !textAnswer) ||
                                    (currentExercise.type === 'mcq' && selectedOption === null) ||
                                    (currentExercise.type === 'fill_gaps' && Object.keys(fillGapsAnswers).length === 0)
                                    ? styles.checkButtonDisabled : {}
                            ]}
                            onPress={handleCheck}
                            disabled={
                                (currentExercise.type === 'input' && !textAnswer) ||
                                (currentExercise.type === 'mcq' && selectedOption === null) ||
                                (currentExercise.type === 'fill_gaps' && Object.keys(fillGapsAnswers).length === 0)
                            }
                        >
                            <Text style={styles.checkButtonText}>Send</Text>
                        </TouchableOpacity>
                    )}
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#121212" },
    header: { flexDirection: "row", alignItems: "center", padding: 16, paddingTop: 50 },
    backButton: { marginRight: 16 },
    progressContainer: { flex: 1, height: 8, backgroundColor: "#2B2B39", borderRadius: 4 },
    progressBar: { flex: 1, borderRadius: 4, overflow: "hidden" },
    progressFill: { height: "100%", backgroundColor: "#5B5FED" },

    content: { flex: 1, padding: 20 },
    title: { fontSize: 22, fontWeight: "bold", color: "white", marginBottom: 8 },
    description: { fontSize: 16, color: "#A0A0A0", marginBottom: 24 },
    questionText: { fontSize: 18, color: "white", marginBottom: 20, fontWeight: "500" },

    // MCQ Styles
    optionsContainer: { gap: 12 },
    optionButton: {
        flexDirection: "row", alignItems: "center", padding: 16,
        backgroundColor: "#1E1E24", borderRadius: 12, borderWidth: 1, borderColor: "#2B2B39"
    },
    optionSelected: { borderColor: "#5B5FED", backgroundColor: "#252540" },
    optionCorrect: { borderColor: "#4ADE80", backgroundColor: "rgba(74, 222, 128, 0.1)" },
    optionWrong: { borderColor: "#FF6B6B", backgroundColor: "rgba(255, 107, 107, 0.1)" },
    radioCircle: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: "#666", marginRight: 12 },
    radioSelected: { borderColor: "#5B5FED", backgroundColor: "#5B5FED" },
    optionText: { color: "white", fontSize: 16 },

    // Input Styles
    input: {
        backgroundColor: "#1E1E24", color: "white", padding: 16,
        borderRadius: 12, fontSize: 16, borderWidth: 1, borderColor: "#2B2B39"
    },

    // Code Styles
    codeLabel: { color: "#A0A0A0", marginBottom: 8 },
    codeInput: { fontFamily: "monospace", minHeight: 150, textAlignVertical: "top" },

    // Fill Gaps Styles
    codeContainer: {
        backgroundColor: "#1E1E24", padding: 20, borderRadius: 12, marginBottom: 24
    },
    codeText: { color: "white", fontFamily: "monospace", fontSize: 16, lineHeight: 28 },
    gapPlaceholder: {
        backgroundColor: "#2B2B39", paddingHorizontal: 12, paddingVertical: 4,
        borderRadius: 6, overflow: "hidden", color: "#5B5FED", fontWeight: "bold"
    },
    gapFilled: { backgroundColor: "#252540" },
    wordBank: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
    wordButton: {
        backgroundColor: "#2B2B39", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8
    },
    wordUsed: { opacity: 0.3 },
    wordText: { color: "white", fontWeight: "600" },
    resetButton: { marginLeft: "auto", padding: 10 },
    resetText: { color: "#FF6B6B" },

    // Footer Styles
    footer: { padding: 20, borderTopWidth: 1, borderTopColor: "#2B2B39" },
    // Updated Footer Styles for Screenshot Match
    footerCorrect: { backgroundColor: "#1a2e1a", borderTopColor: "transparent", paddingTop: 30 },
    footerWrong: { backgroundColor: "#2e1a1a", borderTopColor: "transparent", paddingTop: 30 },

    recommendationCard: {
        backgroundColor: "rgba(255, 165, 0, 0.1)",
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "rgba(255, 165, 0, 0.3)",
        marginBottom: 16,
    },
    recommendationHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
        gap: 8,
    },
    recommendationTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#FFA500",
    },
    recommendationText: {
        color: "#E0E0E0",
        fontSize: 14,
        marginBottom: 12,
        lineHeight: 20,
    },
    difficultyBadge: {
        alignSelf: "flex-start",
        backgroundColor: "rgba(255, 165, 0, 0.2)",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    difficultyText: {
        color: "#FFA500",
        fontSize: 12,
        fontWeight: "bold",
    },

    checkButton: {
        backgroundColor: "#5B5FED", padding: 16, borderRadius: 12, alignItems: "center"
    },
    checkButtonDisabled: { backgroundColor: "#2B2B39", opacity: 0.5 },
    checkButtonText: { color: "white", fontSize: 16, fontWeight: "bold" },

    feedbackContainer: { gap: 20 },
    feedbackHeader: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 10 },
    feedbackTitle: { fontSize: 20, fontWeight: "bold", color: "white" },
    solutionContainer: { backgroundColor: "rgba(0,0,0,0.2)", padding: 12, borderRadius: 8 },
    solutionLabel: { color: "#A0A0A0", fontSize: 12, marginBottom: 4 },
    solutionText: { color: "white", fontFamily: "monospace" },
    continueButton: {
        backgroundColor: "white", padding: 16, borderRadius: 30, alignItems: "center", width: "100%"
    },
    continueButtonText: { color: "#121212", fontSize: 16, fontWeight: "bold" },

    jumpButton: {
        backgroundColor: "#FFA500",
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginTop: 12,
        alignSelf: "flex-start"
    },
    jumpButtonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 14
    }
});
