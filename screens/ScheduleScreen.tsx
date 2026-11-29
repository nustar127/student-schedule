import React, { useState } from "react";
import Svg, { Path } from "react-native-svg";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from "react-native";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../App";
import LessonCard from "../components/LessonCard";

type Props = NativeStackScreenProps<RootStackParamList, "Schedule">;

const lessons = [
  {
    id: "1",
    title: "Программирование",
    type: "Лекция",
    time: "09:00",
    endTime: "10:30",
    room: "301",
    teacher: "Иванов И.И.",
  },
  {
    id: "2",
    title: "Математика",
    type: "Практика",
    time: "10:40",
    endTime: "12:10",
    room: "215",
    teacher: "Петрова А.А.",
  },
  {
    id: "3",
    title: "Базы данных",
    type: "Лабораторная",
    time: "13:00",
    endTime: "14:30",
    room: "412",
    teacher: "Сидоров В.В.",
  },
  {
    id: "4",
    title: "Веб-разработка",
    type: "Практика",
    time: "14:40",
    endTime: "16:10",
    room: "208",
    teacher: "Кузнецов Д.А.",
  },
  {
    id: "5",
    title: "Английский язык",
    type: "Практика",
    time: "16:20",
    endTime: "17:50",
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
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "favorites">("all");

  const visibleLessons =
    activeTab === "all"
      ? lessons
      : lessons.filter((lesson) => favoriteIds.includes(lesson.id));

  function toggleFavorite(id: string) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={visibleLessons}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <LessonCard
            lesson={item}
            isFavorite={favoriteIds.includes(item.id)}
            onToggleFavorite={() => toggleFavorite(item.id)}
            onPress={() =>
              navigation.navigate("LessonDetails", {
                lesson: item,
              })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>Пока нет важных занятий</Text>

            <Text style={styles.emptyText}>
              Нажмите ☆ на карточке занятия, чтобы добавить его в важное.
            </Text>
          </View>
        }
        ListHeaderComponent={
          <View>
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
                  style={[
                    styles.dayButton,
                    index === 0 && styles.activeDayButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayText,
                      index === 0 && styles.activeDayText,
                    ]}
                  >
                    {day.day}
                  </Text>
                  <Text
                    style={[
                      styles.dayText,
                      index === 0 && styles.activeDayText,
                    ]}
                  >
                    {day.date}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.tabs}>
              <Pressable
                onPress={() => setActiveTab("all")}
                style={activeTab === "all" ? styles.tabActive : styles.tab}
              >
                <Text
                  style={
                    activeTab === "all" ? styles.tabTextActive : styles.tabText
                  }
                >
                  Все
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setActiveTab("favorites")}
                style={
                  activeTab === "favorites" ? styles.tabActive : styles.tab
                }
              >
                <Text
                  style={
                    activeTab === "favorites"
                      ? styles.tabTextActive
                      : styles.tabText
                  }
                >
                  Важное
                  {favoriteIds.length > 0 ? ` (${favoriteIds.length})` : ""}
                </Text>
              </Pressable>
            </View>

            <Text style={styles.dateTitle}>Понедельник, 23 ноября</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      <View style={styles.bottomNav}>
        <Pressable style={styles.navItem}>
          <Svg width={18} height={20} viewBox="0 0 18 20" fill="none">
            <Path
              d="M2 20C1.45 20 0.979167 19.8042 0.5875 19.4125C0.195833 19.0208 0 18.55 0 18V4C0 3.45 0.195833 2.97917 0.5875 2.5875C0.979167 2.19583 1.45 2 2 2H3V0H5V2H13V0H15V2H16C16.55 2 17.0208 2.19583 17.4125 2.5875C17.8042 2.97917 18 3.45 18 4V18C18 18.55 17.8042 19.0208 17.4125 19.4125C17.0208 19.8042 16.55 20 16 20H2V20M2 18H16V18V18V8H2V18V18V18V18M2 6H16V4V4V4H2V4V4V6V6M2 6V4V4V4V4V4V4V6V6V6"
              fill="#224BDD"
            />
          </Svg>
          <Text style={[styles.navText, styles.navTextActive]}>Расписание</Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <Svg width={22} height={16} viewBox="0 0 22 16" fill="none">
            <Path
              d="M13 5.9V4.2C13.55 3.96667 14.1125 3.79167 14.6875 3.675C15.2625 3.55833 15.8667 3.5 16.5 3.5C16.9333 3.5 17.3583 3.53333 17.775 3.6C18.1917 3.66667 18.6 3.75 19 3.85V5.45C18.6 5.3 18.1958 5.1875 17.7875 5.1125C17.3792 5.0375 16.95 5 16.5 5C15.8667 5 15.2583 5.07917 14.675 5.2375C14.0917 5.39583 13.5333 5.61667 13 5.9V5.9M13 11.4V9.7C13.55 9.46667 14.1125 9.29167 14.6875 9.175C15.2625 9.05833 15.8667 9 16.5 9C16.9333 9 17.3583 9.03333 17.775 9.1C18.1917 9.16667 18.6 9.25 19 9.35V10.95C18.6 10.8 18.1958 10.6875 17.7875 10.6125C17.3792 10.5375 16.95 10.5 16.5 10.5C15.8667 10.5 15.2583 10.575 14.675 10.725C14.0917 10.875 13.5333 11.1 13 11.4V11.4M13 8.65V6.95C13.55 6.71667 14.1125 6.54167 14.6875 6.425C15.2625 6.30833 15.8667 6.25 16.5 6.25C16.9333 6.25 17.3583 6.28333 17.775 6.35C18.1917 6.41667 18.6 6.5 19 6.6V8.2C18.6 8.05 18.1958 7.9375 17.7875 7.8625C17.3792 7.7875 16.95 7.75 16.5 7.75C15.8667 7.75 15.2583 7.82917 14.675 7.9875C14.0917 8.14583 13.5333 8.36667 13 8.65V8.65M5.5 12C6.28333 12 7.04583 12.0875 7.7875 12.2625C8.52917 12.4375 9.26667 12.7 10 13.05V3.2C9.31667 2.8 8.59167 2.5 7.825 2.3C7.05833 2.1 6.28333 2 5.5 2C4.9 2 4.30417 2.05833 3.7125 2.175C3.12083 2.29167 2.55 2.46667 2 2.7V2.7V2.7V12.6V12.6V12.6C2.58333 12.4 3.1625 12.25 3.7375 12.15C4.3125 12.05 4.9 12 5.5 12V12M12 13.05C12.7333 12.7 13.4708 12.4375 14.2125 12.2625C14.9542 12.0875 15.7167 12 16.5 12C17.1 12 17.6875 12.05 18.2625 12.15C18.8375 12.25 19.4167 12.4 20 12.6V12.6V12.6V2.7V2.7V2.7C19.45 2.46667 18.8792 2.29167 18.2875 2.175C17.6958 2.05833 17.1 2 16.5 2C15.7167 2 14.9417 2.1 14.175 2.3C13.4083 2.5 12.6833 2.8 12 3.2V13.05V13.05M11 16C10.2 15.3667 9.33333 14.875 8.4 14.525C7.46667 14.175 6.5 14 5.5 14C4.8 14 4.1125 14.0917 3.4375 14.275C2.7625 14.4583 2.11667 14.7167 1.5 15.05C1.15 15.2333 0.8125 15.225 0.4875 15.025C0.1625 14.825 0 14.5333 0 14.15V2.1C0 1.91667 0.0458333 1.74167 0.1375 1.575C0.229167 1.40833 0.366667 1.28333 0.55 1.2C1.31667 0.8 2.11667 0.5 2.95 0.3C3.78333 0.1 4.63333 0 5.5 0C6.46667 0 7.4125 0.125 8.3375 0.375C9.2625 0.625 10.15 1 11 1.5C11.85 1 12.7375 0.625 13.6625 0.375C14.5875 0.125 15.5333 0 16.5 0C17.3667 0 18.2167 0.1 19.05 0.3C19.8833 0.5 20.6833 0.8 21.45 1.2C21.6333 1.28333 21.7708 1.40833 21.8625 1.575C21.9542 1.74167 22 1.91667 22 2.1V14.15C22 14.5333 21.8375 14.825 21.5125 15.025C21.1875 15.225 20.85 15.2333 20.5 15.05C19.8833 14.7167 19.2375 14.4583 18.5625 14.275C17.8875 14.0917 17.2 14 16.5 14C15.5 14 14.5333 14.175 13.6 14.525C12.6667 14.875 11.8 15.3667 11 16V16M6 7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65"
              fill="#747687"
            />
          </Svg>
          <Text style={styles.navText}>Предметы</Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <Svg width={18} height={16} viewBox="0 0 18 16" fill="none">
            <Path
              d="M0 10V8H7V10H0V10M0 6V4H11V6H0V6M0 2V0H11V2H0V2M9 16V12.925L14.525 7.425C14.675 7.275 14.8417 7.16667 15.025 7.1C15.2083 7.03333 15.3917 7 15.575 7C15.775 7 15.9667 7.0375 16.15 7.1125C16.3333 7.1875 16.5 7.3 16.65 7.45L17.575 8.375C17.7083 8.525 17.8125 8.69167 17.8875 8.875C17.9625 9.05833 18 9.24167 18 9.425C18 9.60833 17.9667 9.79583 17.9 9.9875C17.8333 10.1792 17.725 10.35 17.575 10.5L12.075 16H9V16M16.5 9.425V9.425L15.575 8.5V8.5L16.5 9.425V9.425M10.5 14.5H11.45L14.475 11.45L14.025 10.975L13.55 10.525L10.5 13.55V14.5V14.5M14.025 10.975L13.55 10.525V10.525L14.475 11.45V11.45L14.025 10.975V10.975"
              fill="#747687"
            />
          </Svg>

          <Text style={styles.navText}>Заметки</Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
            <Path
              d="M3.85 15.1C4.7 14.45 5.65 13.9375 6.7 13.5625C7.75 13.1875 8.85 13 10 13C11.15 13 12.25 13.1875 13.3 13.5625C14.35 13.9375 15.3 14.45 16.15 15.1C16.7333 14.4167 17.1875 13.6417 17.5125 12.775C17.8375 11.9083 18 10.9833 18 10C18 7.78333 17.2208 5.89583 15.6625 4.3375C14.1042 2.77917 12.2167 2 10 2C7.78333 2 5.89583 2.77917 4.3375 4.3375C2.77917 5.89583 2 7.78333 2 10C2 10.9833 2.1625 11.9083 2.4875 12.775C2.8125 13.6417 3.26667 14.4167 3.85 15.1V15.1M10 11C9.01667 11 8.1875 10.6625 7.5125 9.9875C6.8375 9.3125 6.5 8.48333 6.5 7.5C6.5 6.51667 6.8375 5.6875 7.5125 5.0125C8.1875 4.3375 9.01667 4 10 4C10.9833 4 11.8125 4.3375 12.4875 5.0125C13.1625 5.6875 13.5 6.51667 13.5 7.5C13.5 8.48333 13.1625 9.3125 12.4875 9.9875C11.8125 10.6625 10.9833 11 10 11V11M10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C11.3833 0 12.6833 0.2625 13.9 0.7875C15.1167 1.3125 16.175 2.025 17.075 2.925C17.975 3.825 18.6875 4.88333 19.2125 6.1C19.7375 7.31667 20 8.61667 20 10C20 11.3833 19.7375 12.6833 19.2125 13.9C18.6875 15.1167 17.975 16.175 17.075 17.075C16.175 17.975 15.1167 18.6875 13.9 19.2125C12.6833 19.7375 11.3833 20 10 20V20M10 18C10.8833 18 11.7167 17.8708 12.5 17.6125C13.2833 17.3542 14 16.9833 14.65 16.5C14 16.0167 13.2833 15.6458 12.5 15.3875C11.7167 15.1292 10.8833 15 10 15C9.11667 15 8.28333 15.1292 7.5 15.3875C6.71667 15.6458 6 16.0167 5.35 16.5C6 16.9833 6.71667 17.3542 7.5 17.6125C8.28333 17.8708 9.11667 18 10 18V18M10 9C10.4333 9 10.7917 8.85833 11.075 8.575C11.3583 8.29167 11.5 7.93333 11.5 7.5C11.5 7.06667 11.3583 6.70833 11.075 6.425C10.7917 6.14167 10.4333 6 10 6C9.56667 6 9.20833 6.14167 8.925 6.425C8.64167 6.70833 8.5 7.06667 8.5 7.5C8.5 7.93333 8.64167 8.29167 8.925 8.575C9.20833 8.85833 9.56667 9 10 9V9M10 7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5M10 16.5V16.5V16.5V16.5V16.5V16.5V16.5V16.5V16.5V16.5"
              fill="#747687"
            />
          </Svg>
          <Text style={styles.navText}>Профиль</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9F9FF",
  },

  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },

  container: {
    flex: 1,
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
  main: {
    flex: 1,
  },

  bottomNav: {
    height: 86,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#EEF0F6",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingBottom: 8,
  },

  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  navIcon: {
    fontSize: 28,
    color: "#777B8D",
    marginBottom: 3,
  },

  navText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#777B8D",
  },

  navTextActive: {
    color: "#224BDD",
    fontWeight: "600",
  },

  tabs: {
    flexDirection: "row",
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 11,
  },

  tabActive: {
    flex: 1,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 11,
    backgroundColor: "#224BDD",
  },

  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
  },

  tabTextActive: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  emptyContainer: {
    alignItems: "center",
    paddingHorizontal: 30,
    paddingVertical: 50,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#171923",
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#6B7280",
    textAlign: "center",
  },
});
