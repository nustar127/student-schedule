import React from "react";
import { SafeAreaView, View, Text, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import BottomNav from "../components/BottomNav";
import Button from "../components/Button";
import { useAuth } from "../contexts/AuthContext";

type RootStackParamList = {
  Login: undefined;
  Schedule: undefined;
  LessonDetails: { lesson: any };
  Profile: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

export default function ProfileScreen({ navigation }: Props) {
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    navigation.navigate("Login");
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Профиль</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Пользователь</Text>

          <Text style={styles.user}>{user ?? "Гость"}</Text>
        </View>

        {user ? (
          <Button onPress={handleLogout}>Выйти</Button>
        ) : (
          <Button onPress={() => navigation.navigate("Login")}>Войти</Button>
        )}
      </View>

      <BottomNav
        activeTab="profile"
        onSchedulePress={() => navigation.navigate("Schedule")}
        onSubjectsPress={() => {}}
        onNotesPress={() => {}}
        onProfilePress={() => {}}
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
    paddingTop: 50,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#171923",
    marginBottom: 28,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
  },

  label: {
    fontSize: 14,
    color: "#747687",
    marginBottom: 8,
  },

  user: {
    fontSize: 20,
    fontWeight: "700",
    color: "#151515",
  },
});
