import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";

type Lesson = {
  id: string;
  title: string;
  type: string;
  time: string;
  endTime: string;
  room: string;
  teacher: string;
};

type Props = {
  lesson: Lesson;
  onPress: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export default function LessonCard({
  lesson,
  onPress,
  isFavorite,
  onToggleFavorite,
}: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.blueLine} />

      <View style={styles.timeBlock}>
        <Text style={styles.time}>{lesson.time}</Text>
        <Text style={styles.endTime}>{lesson.endTime}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{lesson.title}</Text>

        <Text style={styles.type}>
          {lesson.type} · ауд. {lesson.room}
        </Text>
        <View style={styles.teacherBox}>
          <Svg width={10} height={10} viewBox="0 0 10 10" fill="none">
            <Path
              d="M4.66667 4.66667C4.025 4.66667 3.47569 4.43819 3.01875 3.98125C2.56181 3.52431 2.33333 2.975 2.33333 2.33333C2.33333 1.69167 2.56181 1.14236 3.01875 0.685417C3.47569 0.228472 4.025 0 4.66667 0C5.30833 0 5.85764 0.228472 6.31458 0.685417C6.77153 1.14236 7 1.69167 7 2.33333C7 2.975 6.77153 3.52431 6.31458 3.98125C5.85764 4.43819 5.30833 4.66667 4.66667 4.66667V4.66667M0 9.33333V7.7C0 7.36944 0.0850694 7.06563 0.255208 6.78854C0.425347 6.51146 0.651389 6.3 0.933333 6.15417C1.53611 5.85278 2.14861 5.62674 2.77083 5.47604C3.39306 5.32535 4.025 5.25 4.66667 5.25C5.30833 5.25 5.94028 5.32535 6.5625 5.47604C7.18472 5.62674 7.79722 5.85278 8.4 6.15417C8.68194 6.3 8.90799 6.51146 9.07812 6.78854C9.24826 7.06563 9.33333 7.36944 9.33333 7.7V9.33333H0V9.33333M1.16667 8.16667H8.16667V7.7C8.16667 7.59306 8.13993 7.49583 8.08646 7.40833C8.03299 7.32083 7.9625 7.25278 7.875 7.20417C7.35 6.94167 6.82014 6.74479 6.28542 6.61354C5.75069 6.48229 5.21111 6.41667 4.66667 6.41667C4.12222 6.41667 3.58264 6.48229 3.04792 6.61354C2.51319 6.74479 1.98333 6.94167 1.45833 7.20417C1.37083 7.25278 1.30035 7.32083 1.24688 7.40833C1.1934 7.49583 1.16667 7.59306 1.16667 7.7V8.16667V8.16667M4.66667 3.5C4.9875 3.5 5.26215 3.38576 5.49062 3.15729C5.7191 2.92882 5.83333 2.65417 5.83333 2.33333C5.83333 2.0125 5.7191 1.73785 5.49062 1.50937C5.26215 1.2809 4.9875 1.16667 4.66667 1.16667C4.34583 1.16667 4.07118 1.2809 3.84271 1.50937C3.61424 1.73785 3.5 2.0125 3.5 2.33333C3.5 2.65417 3.61424 2.92882 3.84271 3.15729C4.07118 3.38576 4.34583 3.5 4.66667 3.5V3.5M4.66667 2.33333V2.33333V2.33333V2.33333V2.33333V2.33333V2.33333V2.33333V2.33333V2.33333M4.66667 8.16667V8.16667V8.16667V8.16667V8.16667V8.16667V8.16667V8.16667V8.16667V8.16667V8.16667V8.16667V8.16667"
              fill="#575C67"
            />
          </Svg>
          <Text style={styles.teacher}>{lesson.teacher}</Text>
        </View>
      </View>
      <Pressable
        onPress={onToggleFavorite}
        hitSlop={8}
        style={styles.favoriteButton}
      >
        <Text
          style={isFavorite ? styles.favoriteActive : styles.favoriteInactive}
        >
          {isFavorite ? "★" : "☆"}
        </Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    minHeight: 108,
    marginBottom: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  blueLine: {
    width: 5,
    backgroundColor: "#294DE0",
  },

  timeBlock: {
    width: 72,
    paddingTop: 22,
    paddingLeft: 18,
  },

  time: {
    fontSize: 16,
    fontWeight: "700",
    color: "#171923",
  },

  endTime: {
    fontSize: 12,
    fontWeight: "700",
    color: "#747687",
  },

  content: {
    flex: 1,
    paddingVertical: 18,
    paddingHorizontal: 14,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#171923",
    marginBottom: 4,
  },

  type: {
    fontSize: 14,
    color: "#444655",
    marginBottom: 8,
  },

  teacherBox: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },

  teacher: {
    fontSize: 12,
    color: "#6B7280",
  },

  favoriteButton: {
    width: 44,
    alignItems: "center",
    justifyContent: "center",
  },

  favoriteActive: {
    fontSize: 24,
    color: "#224BDD",
  },

  favoriteInactive: {
    fontSize: 24,
    color: "#C9CEDA",
  },
});
