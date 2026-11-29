import React, { useState, useMemo } from "react";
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
import { useAuth } from "../contexts/AuthContext";
import BottomNav from "../components/BottomNav";
import ErrorView from "../components/ErrorView";
import { useFetch } from "../hooks/useFetch";
import { Lesson } from "../api/types";

type Props = NativeStackScreenProps<RootStackParamList, "Schedule">;

const weekDays = [
  { short: "Пн", apiDay: "Понедельник" },
  { short: "Вт", apiDay: "Вторник" },
  { short: "Ср", apiDay: "Среда" },
  { short: "Чт", apiDay: "Четверг" },
  { short: "Пт", apiDay: "Пятница" },
  { short: "Сб", apiDay: "Суббота" },
  { short: "Вс", apiDay: "Воскресенье" },
];

function getWeekDates() {
  const today = new Date();
  const day = today.getDay();

  const monday = new Date(today);

  const diff = day === 0 ? -6 : 1 - day;

  monday.setDate(today.getDate() + diff);

  return weekDays.map((item, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    return {
      ...item,
      date: date.getDate(),
    };
  });
}

export default function ScheduleScreen({ navigation }: Props) {
  const days = getWeekDates();
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "favorites">("all");

  const { user } = useAuth();

  const activeDay = days[activeDayIndex].apiDay;

  const path = `/lessons?day=${encodeURIComponent(activeDay)}`;

  const { data, loading, error, reload } = useFetch<Lesson[]>(path);

  const visibleLessons = useMemo(() => {
    if (!data) {
      return [];
    }

    if (activeTab === "favorites") {
      return data.filter((lesson) => favoriteIds.includes(lesson.id));
    }

    return data;
  }, [data, activeTab, favoriteIds]);

  function toggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  }

  if (loading && !data) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Загрузка расписания...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error && !data) {
    return (
      <SafeAreaView style={styles.container}>
        <ErrorView message={error} onRetry={reload} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={visibleLessons}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <LessonCard
            lesson={item}
            isFavorite={favoriteIds.includes(item.id)}
            onToggleFavorite={() => toggleFavorite(item.id)}
            onPress={() =>
              navigation.navigate("LessonDetails", {
                id: item.id,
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
                <Text style={styles.greeting}>Расписание для {user}</Text>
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
                  key={day.apiDay}
                  onPress={() => setActiveDayIndex(index)}
                  style={[
                    styles.dayButton,
                    index === activeDayIndex && styles.activeDayButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayText,
                      index === activeDayIndex && styles.activeDayText,
                    ]}
                  >
                    {day.short}
                  </Text>

                  <Text
                    style={[
                      styles.dayText,
                      index === activeDayIndex && styles.activeDayText,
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

            <Text style={styles.dateTitle}>
              {activeDay}, {days[activeDayIndex].date} ноября
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      <BottomNav
        activeTab="schedule"
        onSchedulePress={() => {}}
        onSubjectsPress={() => {}}
        onNotesPress={() => navigation.navigate("Notes")}
        onProfilePress={() => navigation.navigate("Profile")}
      />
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
    backgroundColor: "#F9F9FF",
  },

  container: {
    flex: 1,
    paddingTop: 32,
    backgroundColor: "#F9F9FF",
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

  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    fontSize: 16,
    color: "#6B7280",
  },
});
