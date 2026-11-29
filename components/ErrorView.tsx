import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import Button from './Button';

type ErrorViewProps = {
  message: string;
  onRetry: () => void;
};

export default function ErrorView({
  message,
  onRetry,
}: ErrorViewProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Не удалось загрузить данные
      </Text>

      <Text style={styles.message}>
        {message}
      </Text>

      <Button
        variant="secondary"
        onPress={onRetry}
      >
        Повторить
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#151515',
    textAlign: 'center',
    marginBottom: 10,
  },
  message: {
    fontSize: 15,
    color: '#777',
    textAlign: 'center',
    marginBottom: 20,
  },
});