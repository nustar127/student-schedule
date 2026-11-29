import React, { useState } from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import Svg, { Path } from "react-native-svg";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useFetch } from "../hooks/useFetch";
import { Lesson } from "../api/types";
import ErrorView from "../components/ErrorView";

import type { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "LessonDetails">;

export default function LessonDetailsScreen({ navigation, route }: Props) {
  const { id } = route.params;

  const {
    data: lesson,
    loading,
    error,
    reload,
  } = useFetch<Lesson>(`/lessons/${id}`);

  const [reminderCount, setReminderCount] = useState(1);

  const reminderInterval = reminderCount * 5;

  function decreaseReminder() {
    setReminderCount((prev) => Math.max(1, prev - 1));
  }

  function increaseReminder() {
    setReminderCount((prev) => prev + 1);
  }

  if (loading && !lesson) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.loadingText}>
            Загрузка занятия...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error && !lesson) {
    return (
      <SafeAreaView style={styles.container}>
        <ErrorView
          message={error}
          onRetry={reload}
        />
      </SafeAreaView>
    );
  }

  if (!lesson) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>

          <Text style={styles.headerTitle}>Занятие</Text>

          <Pressable style={styles.moreButton}>
            <Text style={styles.moreIcon}>⋮</Text>
          </Pressable>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.mainCard}>
            <View style={styles.todayBadge}>
              <Text style={styles.todayText}>Сегодня</Text>
            </View>

            <Text style={styles.lessonTitle}>{lesson.title}</Text>

            <Text style={styles.lessonSubtitle}>
              {lesson.type === "Лабораторная"
                ? "Лабораторная работа №4"
                : lesson.type}
            </Text>
          </View>

          <View style={styles.infoCard}>
            <InfoRow
              icon={
                <Svg width={19} height={19} viewBox="0 0 19 19" fill="none">
                  <Path
                    d="M9.06252 4.06252V9.06252L12.3959 10.7292M0.729187 9.06252C0.729187 13.6618 4.46323 17.3959 9.06252 17.3959C13.6618 17.3959 17.3959 13.6618 17.3959 9.06252C17.3959 4.46323 13.6618 0.729187 9.06252 0.729187C4.46323 0.729187 0.729187 4.46323 0.729187 9.06252Z"
                    stroke="#444655"
                    strokeWidth={1.45833}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              }
              label="Время"
              value={`${lesson.time} – 11:45`}
            />

            <InfoRow
              icon={
                <Svg width={17} height={19} viewBox="0 0 17 19" fill="none">
                  <Path
                    d="M11.5625 0.729187V4.06252M4.89585 0.729187V4.06252M0.729187 7.39585H15.7292M2.39585 2.39585H14.0625C14.983 2.39585 15.7292 3.14205 15.7292 4.06252V15.7292C15.7292 16.6497 14.983 17.3959 14.0625 17.3959H2.39585C1.47538 17.3959 0.729187 16.6497 0.729187 15.7292V4.06252C0.729187 3.14205 1.47538 2.39585 2.39585 2.39585Z"
                    stroke="#444655"
                    strokeWidth={1.45833}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              }
              label="Дата"
              value="Понедельник, 16 ноября"
            />

            <InfoRow
              icon={
                <Svg width={15} height={19} viewBox="0 0 15 19" fill="none">
                  <Path
                    d="M14.0625 7.39585C14.0625 12.3959 7.39585 17.3959 7.39585 17.3959C7.39585 17.3959 0.729187 12.3959 0.729187 7.39585C0.729187 3.71642 3.71642 0.729187 7.39585 0.729187C11.0753 0.729187 14.0625 3.71642 14.0625 7.39585ZM4.89585 7.39585C4.89585 8.77564 6.01607 9.89585 7.39585 9.89585C8.77564 9.89585 9.89585 8.77564 9.89585 7.39585C9.89585 6.01607 8.77564 4.89585 7.39585 4.89585C6.01607 4.89585 4.89585 6.01607 4.89585 7.39585Z"
                    stroke="#444655"
                    strokeWidth={1.45833}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              }
              label="Аудитория"
              value={`${lesson.room}, корпус 2`}
            />

            <InfoRow
              icon={
                <Svg width={14} height={17} viewBox="0 0 14 17" fill="none">
                  <Path
                    d="M12.3959 15.7292V14.0625C12.3959 12.2216 10.9035 10.7292 9.06252 10.7292H4.06252C2.22157 10.7292 0.729187 12.2216 0.729187 14.0625V15.7292M3.22919 4.06252C3.22919 5.90224 4.7228 7.39585 6.56252 7.39585C8.40224 7.39585 9.89585 5.90224 9.89585 4.06252C9.89585 2.2228 8.40224 0.729187 6.56252 0.729187C4.7228 0.729187 3.22919 2.2228 3.22919 4.06252Z"
                    stroke="#444655"
                    strokeWidth={1.45833}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              }
              label="Преподаватель"
              value="Петрова А. С."
            />

            <InfoRow
              icon={
                <Svg width={19} height={17} viewBox="0 0 19 17" fill="none">
                  <Path
                    d="M12.3959 15.7292V14.0625C12.3959 12.2216 10.9035 10.7292 9.06252 10.7292H4.06252C2.22157 10.7292 0.729187 12.2216 0.729187 14.0625V15.7292M17.3959 15.7292V14.0625C17.3947 12.5435 16.3667 11.2173 14.8959 10.8375M12.3959 0.83752C13.8708 1.21516 14.9024 2.54418 14.9024 4.06669C14.9024 5.58919 13.8708 6.91821 12.3959 7.29585M3.22919 4.06252C3.22919 5.90224 4.7228 7.39585 6.56252 7.39585C8.40224 7.39585 9.89585 5.90224 9.89585 4.06252C9.89585 2.2228 8.40224 0.729187 6.56252 0.729187C4.7228 0.729187 3.22919 2.2228 3.22919 4.06252Z"
                    stroke="#444655"
                    strokeWidth={1.45833}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              }
              label="Группа"
              value="3 курс, группа 413371"
              last
            />
          </View>

          <View style={styles.descriptionCard}>
            <Text style={styles.sectionTitle}>Описание</Text>

            <Text style={styles.description}>
              Тема: оптимизация SQL-запросов.{"\n"}
              Возьмите с собой ноутбук и отчёт по предыдущей работе
            </Text>
          </View>

          <View style={styles.reminderBlock}>
            <View style={styles.reminderCard}>
              <View style={styles.bellBox}>
                <Svg width={17} height={19} viewBox="0 0 17 19" fill="none">
                  <Path
                    d="M6.91671 16.6667C7.2008 17.1834 7.7437 17.5045 8.33337 17.5045C8.92305 17.5045 9.46594 17.1834 9.75004 16.6667M3.33337 5.83337C3.33337 3.0738 5.5738 0.833374 8.33337 0.833374C11.0929 0.833374 13.3334 3.0738 13.3334 5.83337C13.3334 11.6667 15.8334 13.3334 15.8334 13.3334H0.833374C0.833374 13.3334 3.33337 11.6667 3.33337 5.83337Z"
                    stroke="#224BDD"
                    strokeWidth={1.66667}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>

              <Text style={styles.reminderText}>Напомнить за 15 минут</Text>

              <View style={styles.switch}>
                <View style={styles.switchCircle} />
              </View>
            </View>

            <View style={styles.counterSection}>
              <View style={{ flex: 1, marginRight: 12 }}>
                <Text style={styles.counterTitle}>Количество напоминаний</Text>
                {reminderCount > 1 && (
                  <Text style={styles.counterHint}>
                    Установлено несколько напоминаний
                  </Text>
                )}
              </View>

              <View>
                <View style={styles.counterRow}>
                  <Pressable
                    onPress={decreaseReminder}
                    disabled={reminderCount === 1}
                    style={[
                      styles.counterButton,
                      reminderCount === 1 && styles.counterButtonDisabled,
                    ]}
                  >
                    <Text style={styles.counterButtonText}>−</Text>
                  </Pressable>

                  <Text style={styles.counterValue}>{reminderCount}</Text>

                  <Pressable
                    onPress={increaseReminder}
                    style={styles.counterButton}
                  >
                    <Text style={styles.counterButtonText}>+</Text>
                  </Pressable>
                </View>

                <Text style={styles.counterInfo}>
                  Интервал: {reminderInterval} минут
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.buttonsRow}>
            <Pressable style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Добавить заметку</Text>
            </Pressable>

            <Pressable style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Перенести</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

type InfoRowProps = {
  icon: any;
  label: string;
  value: string;
  last?: boolean;
};

function InfoRow({ icon, label, value, last = false }: InfoRowProps) {
  return (
    <View style={[styles.infoRow, last && styles.lastInfoRow]}>
      <View style={styles.iconContainer}>{icon}</View>

      <Text style={styles.infoLabel}>{label}</Text>

      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9F9FF",
  },

  container: {
    flex: 1,
    paddingTop: 32,
  },

  header: {
    height: 70,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    backgroundColor: "#F9F9FF",
  },

  backButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
  },

  backIcon: {
    fontSize: 46,
    lineHeight: 44,
    color: "#171923",
    fontWeight: "300",
  },

  headerTitle: {
    flex: 1,
    marginLeft: 20,
    fontSize: 16,
    fontWeight: "700",
    color: "#181C23",
  },

  moreButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },

  moreIcon: {
    fontSize: 20,
    lineHeight: 20,
    color: "#171923",
    fontWeight: "700",
  },

  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },

  /* Blue lesson card */

  mainCard: {
    backgroundColor: "#224BDD",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    marginBottom: 16,

    shadowColor: "#224BDD",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 5,
  },

  todayBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },

  todayText: {
    fontSize: 12,
    color: "#224BDD",
    fontWeight: "500",
  },

  lessonTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    lineHeight: 48,
    fontWeight: "700",
  },

  lessonSubtitle: {
    color: "#DDE4FF",
    fontSize: 14,
    lineHeight: 24,
  },

  /* Information card */

  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 16,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },

  infoRow: {
    paddingBlock: 10,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#DDE2FF",
  },

  iconContainer: {
    width: 42,
    alignItems: "center",
    justifyContent: "center",
  },

  infoIcon: {
    fontSize: 20,
    color: "#444655",
  },

  infoLabel: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#444655",
  },

  infoValue: {
    width: "48%",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    color: "#181C23",
    textAlign: "right",
  },

  lastInfoRow: {
    borderBottomWidth: 0,
  },

  /* Description */

  descriptionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 16,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#171923",
    marginBottom: 20,
  },

  description: {
    fontSize: 14,
    lineHeight: 20,
    color: "#444655",
  },

  /* Reminder */

  reminderBlock: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingBlock: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 16,
  },

  reminderCard: {
    flexDirection: "row",
    alignItems: "center",
  },

  bellBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#DDE1FF",
    alignItems: "center",
    justifyContent: "center",
  },

  bell: {
    fontSize: 30,
    color: "#224BDD",
  },

  reminderText: {
    flex: 1,
    marginLeft: 18,
    fontSize: 16,
    fontWeight: "700",
    color: "#171923",
  },

  switch: {
    width: 48,
    height: 28,
    borderRadius: 30,
    backgroundColor: "#224BDD",
    padding: 2,
    justifyContent: "center",
  },

  switchCircle: {
    width: 24,
    height: 24,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-end",
  },

  /* Buttons */

  buttonsRow: {
    flexDirection: "row",
    gap: 32,
  },

  primaryButton: {
    flex: 1,
    paddingBlock: 18,
    borderRadius: 16,
    backgroundColor: "#224BDD",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#224BDD",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 4,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
  },

  secondaryButton: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },

  secondaryButtonText: {
    color: "#171923",
    fontSize: 16,
    paddingBlock: 18,
  },

  counterSection: {
    justifyContent: "space-between",
    flexDirection: "row",
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#DDE2FF",
  },

  counterTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#171923",
    marginBottom: 0,
  },

  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },

  counterButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#224BDD",
    alignItems: "center",
    justifyContent: "center",
  },

  counterButtonDisabled: {
    backgroundColor: "#D9DDE8",
  },

  counterButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  counterValue: {
    minWidth: 24,
    textAlign: "center",
    fontSize: 22,
    fontWeight: "700",
    color: "#171923",
  },

  counterInfo: {
    marginTop: 12,
    textAlign: "center",
    fontSize: 12,
    color: "#4D5262",
  },

  counterHint: {
    marginTop: 6,
    fontSize: 12,
    flexShrink: 1,
    color: "#224BDD",
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    fontSize: 16,
    color: "#6B7280",
  },
});
