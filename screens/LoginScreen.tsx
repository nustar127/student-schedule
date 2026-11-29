import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import Svg, { Path } from "react-native-svg";
import FormField from "../components/FormField";
import Button from "../components/Button";
import { useForm } from "../hooks/useForm";
import { useAuth } from "../contexts/AuthContext";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

type RootStackParamList = {
  Login: undefined;
  Schedule: undefined;
  LessonDetails: { lesson: any };
};

type LoginValues = {
  login: string;
  password: string;
};

function validate(values: LoginValues) {
  const errors: Record<string, string> = {};

  if (!values.login.trim()) {
    errors.login = "Введите логин";
  } else if (values.login.trim().length < 3) {
    errors.login = "Логин должен содержать минимум 3 символа";
  }

  if (!values.password) {
    errors.password = "Введите пароль";
  } else if (values.password.length < 6) {
    errors.password = "Пароль должен быть не короче 6 символов";
  }

  return errors;
}

export default function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();

  const { values, errors, handleChange, handleSubmit } = useForm<LoginValues>(
    {
      login: "",
      password: "",
    },
    validate,
  );

  function onSubmit() {
    handleSubmit((validValues) => {
      login(validValues.login);
      navigation.navigate("Schedule");
    });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.logo}>
            <Svg width={30} height={33} viewBox="0 0 30 33" fill="none">
              <Path
                d="M7.5 19.5C7.5 20.3279 8.17213 21 9 21C9.82787 21 10.5 20.3279 10.5 19.5C10.5 18.6721 9.82787 18 9 18C8.17213 18 7.5 18.6721 7.5 19.5Z"
                fill="white"
              />
              <Path
                d="M13.5 19.5C13.5 20.3279 14.1721 21 15 21C15.8279 21 16.5 20.3279 16.5 19.5C16.5 18.6721 15.8279 18 15 18C14.1721 18 13.5 18.6721 13.5 19.5Z"
                fill="white"
              />
              <Path
                d="M19.5 19.5C19.5 20.3279 20.1721 21 21 21C21.8279 21 22.5 20.3279 22.5 19.5C22.5 18.6721 21.8279 18 21 18C20.1721 18 19.5 18.6721 19.5 19.5Z"
                fill="white"
              />
              <Path
                d="M7.5 25.5C7.5 26.3279 8.17213 27 9 27C9.82787 27 10.5 26.3279 10.5 25.5C10.5 24.6721 9.82787 24 9 24C8.17213 24 7.5 24.6721 7.5 25.5Z"
                fill="white"
              />
              <Path
                d="M13.5 25.5C13.5 26.3279 14.1721 27 15 27C15.8279 27 16.5 26.3279 16.5 25.5C16.5 24.6721 15.8279 24 15 24C14.1721 24 13.5 24.6721 13.5 25.5Z"
                fill="white"
              />
              <Path
                d="M21 1.5V7.5M9 1.5V7.5M1.5 13.5H28.5M7.5 4.5H22.5C25.8115 4.5 28.5 7.18851 28.5 10.5V25.5C28.5 28.8115 25.8115 31.5 22.5 31.5H7.5C4.18851 31.5 1.5 28.8115 1.5 25.5V10.5C1.5 7.18851 4.18851 4.5 7.5 4.5ZM7.5 19.5C7.5 20.3279 8.17213 21 9 21C9.82787 21 10.5 20.3279 10.5 19.5C10.5 18.6721 9.82787 18 9 18C8.17213 18 7.5 18.6721 7.5 19.5ZM13.5 19.5C13.5 20.3279 14.1721 21 15 21C15.8279 21 16.5 20.3279 16.5 19.5C16.5 18.6721 15.8279 18 15 18C14.1721 18 13.5 18.6721 13.5 19.5ZM19.5 19.5C19.5 20.3279 20.1721 21 21 21C21.8279 21 22.5 20.3279 22.5 19.5C22.5 18.6721 21.8279 18 21 18C20.1721 18 19.5 18.6721 19.5 19.5ZM7.5 25.5C7.5 26.3279 8.17213 27 9 27C9.82787 27 10.5 26.3279 10.5 25.5C10.5 24.6721 9.82787 24 9 24C8.17213 24 7.5 24.6721 7.5 25.5ZM13.5 25.5C13.5 26.3279 14.1721 27 15 27C15.8279 27 16.5 26.3279 16.5 25.5C16.5 24.6721 15.8279 24 15 24C14.1721 24 13.5 24.6721 13.5 25.5Z"
                stroke="white"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>

          <Text style={styles.title}>С возвращением!</Text>
          <Text style={styles.subtitle}>
            Войдите, чтобы увидеть своё расписание
          </Text>
        </View>

        <FormField label="Логин" error={errors.login}>
          <TextInput
            style={[styles.input, errors.login && styles.inputError]}
            placeholder="Введите логин"
            value={values.login}
            onChangeText={(text) => handleChange("login", text)}
          />
        </FormField>

        <FormField label="Пароль" error={errors.password}>
          <TextInput
            style={[styles.input, errors.password && styles.inputError]}
            placeholder="Введите пароль"
            value={values.password}
            onChangeText={(text) => handleChange("password", text)}
            secureTextEntry
          />
        </FormField>

        <Button onPress={onSubmit}>Войти</Button>

        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>или</Text>
          <View style={styles.divider} />
        </View>

        <Button variant="secondary" onPress={() => {}}>
          Продолжить через университетский аккаунт
        </Button>

        <View style={styles.registerRow}>
          <Text style={styles.registerText}>Нет аккаунта?</Text>
          <Pressable>
            <Text style={styles.registerLink}> Регистрация</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },

  header: {
    alignItems: "flex-start",
    paddingTop: 32,
  },

  logo: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#224BDD",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },

  logoText: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#171923",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#444655",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 30,
  },

  form: {
    width: "100%",
    marginTop: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#444655",
    marginBottom: 8,
    marginTop: 16,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: "#E1E4EA",
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#171923",
  },

  inputError: {
    borderColor: "#E53935",
  },

  forgotButton: {
    alignSelf: "flex-end",
    marginTop: 10,
  },

  forgotText: {
    color: "#224BDD",
    fontSize: 14,
    fontWeight: "600",
  },

  loginButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#224BDD",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 22,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },

  dividerText: {
    marginHorizontal: 12,
    color: "#9CA3AF",
    fontSize: 13,
  },

  universityButton: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DDE1E8",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  universityButtonText: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "600",
  },

  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 24,
    paddingTop: 56,
  },

  registerText: {
    color: "#6B7280",
    fontSize: 14,
  },

  registerLink: {
    color: "#224BDD",
    fontSize: 14,
    fontWeight: "700",
  },
});
