import React from "react";
import { Text, View, StyleSheet } from "react-native";

type FormFieldProps = {
  label: string;
  children: React.ReactNode;
  error?: string;
};

export default function FormField({ label, children, error }: FormFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      {children}

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
    marginBottom: 8,
  },

  error: {
    color: "#E53935",
    fontSize: 13,
    marginTop: 6,
  },
});
