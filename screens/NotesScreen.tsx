import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Pressable,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../App";
import { useAuth } from "../contexts/AuthContext";
import { useFetch } from "../hooks/useFetch";
import ErrorView from "../components/ErrorView";
import Button from "../components/Button";
import FormField from "../components/FormField";
import BottomNav from "../components/BottomNav";
import { useForm } from "../hooks/useForm";
import { postJson } from "../api/client";
import { Lesson, Note } from "../api/types";

type Props = NativeStackScreenProps<RootStackParamList, "Notes">;

type NoteFormValues = {
  lessonId: string;
  text: string;
};

export default function NotesScreen({ navigation }: Props) {
  const { user } = useAuth();
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);
  const [isLessonOpen, setIsLessonOpen] = useState(false);
  const {
    data: lessons,
    loading: lessonsLoading,
    error: lessonsError,
    reload: reloadLessons,
  } = useFetch<Lesson[]>("/lessons");

  const { data: notes, loading, error, reload } = useFetch<Note[]>("/notes");

  const [submitError, setSubmitError] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);

  const { values, errors, handleChange, handleSubmit } =
    useForm<NoteFormValues>(
      {
        lessonId: "",
        text: "",
      },
      (values) => {
        const nextErrors: Record<string, string> = {};

        if (!values.lessonId.trim()) {
          nextErrors.lessonId = "Введите ID занятия";
        } else if (!Number.isInteger(Number(values.lessonId))) {
          nextErrors.lessonId = "ID занятия должен быть числом";
        }

        if (!values.text.trim()) {
          nextErrors.text = "Введите текст заметки";
        } else if (values.text.length > 500) {
          nextErrors.text = "Текст не должен превышать 500 символов";
        }

        return nextErrors;
      },
    );

  async function onSubmit(validValues: NoteFormValues) {
    setSubmitError(null);
    setSubmitting(true);

    try {
      await postJson<Note>("/notes", {
        lessonId: selectedLessonId,
        text: validValues.text.trim(),
      });

      reload();

      setSelectedLessonId(null);
      handleChange("lessonId", "");
      handleChange("text", "");
    } catch (e) {
      setSubmitError(
        e instanceof Error ? e.message : "Не удалось создать заметку",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Заметки</Text>

        <Text style={styles.subtitle}>
          {user ? `Пользователь: ${user}` : ""}
        </Text>

        <View style={styles.form}>
          <FormField label="Предмет" error={errors.lessonId}>
            <Pressable
              style={styles.dropdown}
              onPress={() => setIsLessonOpen((prev) => !prev)}
            >
              <Text
                style={
                  selectedLessonId
                    ? styles.dropdownText
                    : styles.dropdownPlaceholder
                }
              >
                {selectedLessonId
                  ? lessons?.find((lesson) => lesson.id === selectedLessonId)
                      ?.title
                  : "Выберите предмет"}
              </Text>

              <Text style={styles.arrow}>{isLessonOpen ? "▲" : "▼"}</Text>
            </Pressable>

            {isLessonOpen && (
              <View style={styles.dropdownList}>
                {lessons?.map((lesson) => (
                  <Pressable
                    key={lesson.id}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedLessonId(lesson.id);
                      setIsLessonOpen(false);
                      handleChange("lessonId", String(lesson.id));
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{lesson.title}</Text>

                    <Text style={styles.dropdownItemInfo}>
                      {lesson.day} • {lesson.time}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}
          </FormField>

          <FormField label="Текст заметки" error={errors.text}>
            <TextInput
              style={[
                styles.input,
                styles.textArea,
                errors.text && styles.inputError,
              ]}
              placeholder="Введите заметку"
              multiline
              value={values.text}
              onChangeText={(text) => handleChange("text", text)}
            />
          </FormField>

          {submitError && <Text style={styles.submitError}>{submitError}</Text>}

          <Button onPress={() => handleSubmit(onSubmit)} disabled={submitting}>
            {submitting ? "Сохранение..." : "Добавить заметку"}
          </Button>
        </View>

        <Text style={styles.historyTitle}>История заметок</Text>

        {loading && !notes ? (
          <View style={styles.center}>
            <Text style={styles.loading}>Загрузка заметок...</Text>
          </View>
        ) : error && !notes ? (
          <ErrorView message={error} onRetry={reload} />
        ) : (
          <FlatList
            data={notes ?? []}
            keyExtractor={(item) => String(item.id)}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <Text style={styles.empty}>Пока нет заметок</Text>
            }
            renderItem={({ item }) => (
              <View style={styles.noteCard}>
                <Text style={styles.noteLesson}>Занятие #{item.lessonId}</Text>

                <Text style={styles.noteText}>{item.text}</Text>

                <Text style={styles.noteDate}>
                  {new Date(item.createdAt).toLocaleString("ru-RU")}
                </Text>
              </View>
            )}
          />
        )}
      </View>

      <BottomNav
        activeTab="notes"
        onSchedulePress={() => navigation.navigate("Schedule")}
        onSubjectsPress={() => {}}
        onNotesPress={() => {}}
        onProfilePress={() => navigation.navigate("Profile")}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9FF",
  },

  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#171923",
  },

  subtitle: {
    marginTop: 4,
    marginBottom: 20,
    color: "#6B7280",
  },

  form: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 24,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#E1E3EA",
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    backgroundColor: "#FFFFFF",
  },

  textArea: {
    height: 90,
    paddingTop: 14,
    textAlignVertical: "top",
  },

  inputError: {
    borderColor: "#E53935",
  },

  submitError: {
    color: "#E53935",
    marginBottom: 12,
  },

  historyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#171923",
    marginBottom: 12,
  },

  noteCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },

  noteLesson: {
    fontSize: 13,
    fontWeight: "700",
    color: "#294DE0",
    marginBottom: 6,
  },

  noteText: {
    fontSize: 15,
    color: "#171923",
    lineHeight: 21,
  },

  noteDate: {
    marginTop: 10,
    fontSize: 12,
    color: "#8A8D99",
  },

  empty: {
    textAlign: "center",
    color: "#777",
    marginTop: 20,
  },

  center: {
    alignItems: "center",
    paddingVertical: 20,
  },

  loading: {
    color: "#777",
  },

  dropdown: {
    height: 50,
    borderWidth: 1,
    borderColor: "#E1E3EA",
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dropdownText: {
    fontSize: 15,
    color: "#171923",
  },

  dropdownPlaceholder: {
    fontSize: 15,
    color: "#9A9DA8",
  },

  arrow: {
    fontSize: 12,
    color: "#6B7280",
  },

  dropdownList: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: "#E1E3EA",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },

  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F5",
  },

  dropdownItemText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#171923",
  },

  dropdownItemInfo: {
    marginTop: 3,
    fontSize: 12,
    color: "#8A8D99",
  },
});
