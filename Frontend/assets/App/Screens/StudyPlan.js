import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import LessonItem from "../Components/LessonItem";
import { getCourse } from "../services/api";

export default function StudyPlan({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState(null);
  const [openModules, setOpenModules] = useState({});

  useEffect(() => {
    fetchCourse();
  }, []);

  const fetchCourse = async () => {
    try {
      const courseData = await getCourse();
      setCourse(courseData);

      // Open first module by default
      if (courseData.modules && courseData.modules.length > 0) {
        setOpenModules({ 0: true });
      }
    } catch (error) {
      console.error("Error fetching course:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleModule = (index) => {
    setOpenModules(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleLessonPress = (lesson, moduleTitle) => {
    navigation.navigate("LessonDetail", {
      title: lesson.title,
      content: {
        sections: [
          {
            title: lesson.title,
            text: lesson.content || lesson.description
          }
        ]
      },
      quiz: lesson.quiz,
      exercises: lesson.exercises,
      lesson: lesson, // Pass the entire lesson object
      moduleTitle: moduleTitle, // Pass module title for context
      language: course?.modules?.[0]?.lessons?.[0]?.content?.match(/```(\w+)/)?.[1] || "Python" // Extract language from code blocks
    });
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#6366F1" />
        <Text style={{ color: '#fff', marginTop: 20 }}>Loading your course...</Text>
      </View>
    );
  }

  if (!course || !course.modules) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: '#fff', fontSize: 18 }}>No course found.</Text>
        <Text style={{ color: '#aaa', marginTop: 10 }}>Complete onboarding to generate your course.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Study plan</Text>
      <Text style={styles.subtitle}>for: {course.course_title || 'Your Personalized Course'}</Text>

      {course.modules.map((module, index) => (
        <View key={index} style={styles.card}>
          <TouchableOpacity style={styles.cardHeader} onPress={() => toggleModule(index)}>
            <Text style={styles.cardTitle}>{module.title}</Text>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name={openModules[index] ? "chevron-up" : "chevron-down"} size={20} color="#ccc" />
              <Text style={styles.cardTime}>{module.duration_minutes || 45} min</Text>
            </View>
          </TouchableOpacity>

          {openModules[index] && (
            <View style={styles.cardBody}>
              {module.lessons && module.lessons.map((lesson, lessonIndex) => (
                <LessonItem
                  key={lessonIndex}
                  title={lesson.title}
                  percent={lessonIndex === 0 ? 16 : 0}
                  onPress={() => handleLessonPress(lesson, module.title)}
                />
              ))}
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    padding: 18,
    paddingTop: 54,
  },
  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  subtitle: {
    color: "#aaa",
    fontSize: 15,
    marginBottom: 26,
    letterSpacing: 0.2,
  },
  card: {
    backgroundColor: "#1c1c1c",
    borderRadius: 16,
    marginBottom: 22,
    paddingVertical: 18,
    paddingHorizontal: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingBottom: 2,
    paddingTop: 2,
  },
  cardTitle: {
    color: "white",
    fontSize: 17,
    fontWeight: "700",
    flex: 1,
    letterSpacing: 0.2,
  },
  cardTime: {
    color: "#b3b3b3",
    fontSize: 13,
    marginLeft: 8,
    fontWeight: "500",
  },
  cardBody: {
    paddingHorizontal: 16,
    marginTop: 12,
    borderLeftWidth: 2,
    borderLeftColor: "#6366F1",
    borderRadius: 8,
    backgroundColor: "#23234a33",
    paddingVertical: 8,
  },
});
