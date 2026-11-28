import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../App";
import LessonCard from "../components/LessonCard";
import Svg, { Path } from "react-native-svg";

type Props = NativeStackScreenProps<RootStackParamList, "Schedule">;

const lessons = [
  {
    id: "1",
    title: "Программирование",
    type: "Лекция",
    time: "09:00",
    room: "301",
    teacher: "Иванов И.И.",
  },
  {
    id: "2",
    title: "Математика",
    type: "Практика",
    time: "10:40",
    room: "215",
    teacher: "Петрова А.А.",
  },
  {
    id: "3",
    title: "Базы данных",
    type: "Лабораторная",
    time: "13:00",
    room: "412",
    teacher: "Сидоров В.В.",
  },
  {
    id: "4",
    title: "Веб-разработка",
    type: "Практика",
    time: "14:40",
    room: "208",
    teacher: "Кузнецов Д.А.",
  },
  {
    id: "5",
    title: "Английский язык",
    type: "Практика",
    time: "16:20",
    room: "105",
    teacher: "Смирнова Е.А.",
  },
];

const days = [
  { day: "Пн", date: 23 },
  { day: "Вт", date: 24 },
  { day: "Ср", date: 25 },
  { day: "Чт", date: 26 },
  { day: "Пт", date: 27 },
  { day: "Сб", date: 28 },
  { day: "Вс", date: 29 },
];

export default function ScheduleScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Расписание</Text>
            <Text style={styles.subtitle}>Неделя, 23–29 ноября</Text>
          </View>

          <Pressable style={styles.profileButton}>
            <Svg width={14} height={17} viewBox="0 0 14 17" fill="none">
              <Path
                d="M0 14.1667V12.5H1.66667V6.66667C1.66667 5.51389 2.01389 4.48958 2.70833 3.59375C3.40278 2.69792 4.30556 2.11111 5.41667 1.83333V1.25C5.41667 0.902778 5.53819 0.607639 5.78125 0.364583C6.02431 0.121528 6.31944 0 6.66667 0C7.01389 0 7.30903 0.121528 7.55208 0.364583C7.79514 0.607639 7.91667 0.902778 7.91667 1.25V1.83333C9.02778 2.11111 9.93056 2.69792 10.625 3.59375C11.3194 4.48958 11.6667 5.51389 11.6667 6.66667V12.5H13.3333V14.1667H0V14.1667M6.66667 7.91667V7.91667V7.91667V7.91667V7.91667V7.91667V7.91667V7.91667V7.91667M6.66667 16.6667C6.20833 16.6667 5.81597 16.5035 5.48958 16.1771C5.16319 15.8507 5 15.4583 5 15H8.33333C8.33333 15.4583 8.17014 15.8507 7.84375 16.1771C7.51736 16.5035 7.125 16.6667 6.66667 16.6667V16.6667M3.33333 12.5H10V6.66667C10 5.75 9.67361 4.96528 9.02083 4.3125C8.36806 3.65972 7.58333 3.33333 6.66667 3.33333C5.75 3.33333 4.96528 3.65972 4.3125 4.3125C3.65972 4.96528 3.33333 5.75 3.33333 6.66667V12.5V12.5"
                fill="#444655"
              />
            </Svg>
          </Pressable>
        </View>

        <View style={styles.daysScroll}>
          {days.map((day, index) => (
            <Pressable
              key={day.day}
              style={[styles.dayButton, index === 0 && styles.activeDayButton]}
            >
              <Text
                style={[styles.dayText, index === 0 && styles.activeDayText]}
              >
                {day.day}
              </Text>
              <Text
                style={[styles.dayText, index === 0 && styles.activeDayText]}
              >
                {day.date}
              </Text>
            </Pressable>
          ))}
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.lessonsContainer}
        >
          <Text style={styles.dateTitle}>Понедельник, 23 ноября</Text>

          {lessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onPress={() =>
                navigation.navigate("LessonDetails", {
                  lesson,
                })
              }
            />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9F9FF",
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 32,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 16,
  },

  greeting: {
    fontSize: 28,
    fontWeight: "700",
    color: "#171923",
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#6B7280",
  },

  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  profileText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  daysScroll: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  daysContainer: {
    gap: 8,
  },

  dayButton: {
    width: 40,
    height: 64,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },

  activeDayButton: {
    backgroundColor: "#224BDD",
    borderColor: "#224BDD",
  },

  dayText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6B7280",
  },

  activeDayText: {
    color: "#FFFFFF",
  },

  lessonsContainer: {
    paddingBottom: 24,
  },

  dateTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#171923",
    marginBottom: 14,
  },
});
