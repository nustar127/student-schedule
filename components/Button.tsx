import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

type ButtonProps = {
  children: string;
  variant?: "primary" | "secondary";
  onPress: () => void;
  disabled?: boolean;
};

export default function Button({
  children,
  variant = "primary",
  onPress,
  disabled = false,
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.base,
        variant === "primary" ? styles.primary : styles.secondary,
        disabled && styles.disabled,
      ]}
    >
      <Text
        style={
          variant === "primary" ? styles.textPrimary : styles.textSecondary
        }
      >
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  primary: {
    backgroundColor: "#224BDD",
  },

  secondary: {
    backgroundColor: "#FFFFFF",
    borderColor: "#DDE1E8",
    borderWidth: 1,
  },

  textPrimary: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  textSecondary: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "700",
  },

  disabled: {
    opacity: 0.5,
  },
});
