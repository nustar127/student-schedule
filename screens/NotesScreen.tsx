import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from 'react-native';

import FormField from '../components/FormField';
import Button from '../components/Button';
import ErrorView from '../components/ErrorView';

import { useForm } from '../hooks/useForm';
import { useFetch } from '../hooks/useFetch';
import { useAuth } from '../contexts/AuthContext';

import { postJson, patchJson } from '../api/client';
import {
  Lesson,
  Note,
  NoteStat,
} from '../api/types';

type NoteFormValues = {
  lessonId: string;
  text: string;
};

function validate(values: NoteFormValues) {
  const errors: Record<string, string> = {};

  if (!values.lessonId) {
    errors.lessonId = 'Выберите предмет';
  }

  if (!values.text.trim()) {
    errors.text = 'Введите текст заметки';
  } else if (values.text.length > 500) {
    errors.text = 'Максимум 500 символов';
  }

  return errors;
}

export default function NotesScreen() {
  const { user } = useAuth();

  const [selectedLessonId, setSelectedLessonId] =
    useState<number | null>(null);

  const [isLessonOpen, setIsLessonOpen] =
    useState(false);

  const [submitError, setSubmitError] =
    useState<string | null>(null);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [editingText, setEditingText] =
    useState('');

  const [editError, setEditError] =
    useState<string | null>(null);

  const {
    data: lessons,
    loading: lessonsLoading,
    error: lessonsError,
    reload: reloadLessons,
  } = useFetch<Lesson[]>('/lessons');

  const {
    data: notes,
    loading: notesLoading,
    error: notesError,
    reload: reloadNotes,
  } = useFetch<Note[]>('/notes');

  const {
    data: stats,
    loading: statsLoading,
    error: statsError,
    reload: reloadStats,
  } = useFetch<NoteStat[]>('/notes/stats');

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
  } = useForm<NoteFormValues>(
    {
      lessonId: '',
      text: '',
    },
    validate
  );

  function createNote() {
    setSubmitError(null);

    handleSubmit((validValues) => {
      postJson<Note>('/notes', {
        lessonId: Number(validValues.lessonId),
        text: validValues.text.trim(),
        author: user ?? 'гость',
      })
        .then(() => {
          handleChange('text', '');
          setSelectedLessonId(null);
          reloadNotes();
          reloadStats();
        })
        .catch((error) => {
          setSubmitError(
            error instanceof Error
              ? error.message
              : 'Не удалось создать заметку'
          );
        });
    });
  }

  function startEditing(note: Note) {
    setEditingId(note.id);
    setEditingText(note.text);
    setEditError(null);
  }

  function cancelEditing() {
    setEditingId(null);
    setEditingText('');
    setEditError(null);
  }

  async function saveEdit(noteId: number) {
    setEditError(null);

    if (!editingText.trim()) {
      setEditError('Введите текст заметки');
      return;
    }

    if (editingText.length > 500) {
      setEditError('Максимум 500 символов');
      return;
    }

    try {
      await patchJson<Note>(`/notes/${noteId}`, {
        text: editingText.trim(),
        author: user ?? 'гость',
      });

      cancelEditing();
      reloadNotes();
      reloadStats();
    } catch (error) {
      setEditError(
        error instanceof Error
          ? error.message
          : 'Не удалось изменить заметку'
      );
    }
  }

  if (lessonsError) {
    return (
      <ErrorView
        message={lessonsError}
        onRetry={reloadLessons}
      />
    );
  }

  if (notesError) {
    return (
      <ErrorView
        message={notesError}
        onRetry={reloadNotes}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={notes ?? []}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>
              Мои заметки
            </Text>

            <Text style={styles.subtitle}>
              Добавляйте и редактируйте заметки к занятиям
            </Text>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>
                Новая заметка
              </Text>

              <FormField
                label="Предмет"
                error={errors.lessonId}
              >
                <Pressable
                  style={styles.dropdown}
                  onPress={() =>
                    setIsLessonOpen((prev) => !prev)
                  }
                >
                  <Text
                    style={
                      selectedLessonId
                        ? styles.dropdownText
                        : styles.dropdownPlaceholder
                    }
                  >
                    {selectedLessonId
                      ? lessons?.find(
                          (lesson) =>
                            lesson.id === selectedLessonId
                        )?.title
                      : 'Выберите предмет'}
                  </Text>

                  <Text style={styles.arrow}>
                    {isLessonOpen ? '▲' : '▼'}
                  </Text>
                </Pressable>

                {isLessonOpen && (
                  <View style={styles.dropdownList}>
                    {lessons?.map((lesson) => (
                      <Pressable
                        key={lesson.id}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setSelectedLessonId(
                            lesson.id
                          );
                          setIsLessonOpen(false);
                          handleChange(
                            'lessonId',
                            String(lesson.id)
                          );
                        }}
                      >
                        <Text
                          style={styles.dropdownItemText}
                        >
                          {lesson.title}
                        </Text>

                        <Text
                          style={styles.dropdownItemInfo}
                        >
                          {lesson.day} • {lesson.time}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              </FormField>

              <FormField
                label="Текст заметки"
                error={errors.text}
              >
                <TextInput
                  style={[
                    styles.textarea,
                    errors.text &&
                      styles.inputError,
                  ]}
                  placeholder="Введите заметку"
                  value={values.text}
                  onChangeText={(text) =>
                    handleChange('text', text)
                  }
                  multiline
                  textAlignVertical="top"
                />
              </FormField>

              {submitError && (
                <Text style={styles.serverError}>
                  {submitError}
                </Text>
              )}

              <Button onPress={createNote}>
                Сохранить заметку
              </Button>
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>
                Статистика
              </Text>

              {statsLoading ? (
                <Text style={styles.muted}>
                  Загружаем статистику...
                </Text>
              ) : statsError ? (
                <Text style={styles.serverError}>
                  {statsError}
                </Text>
              ) : (
                stats?.map((item) => (
                  <View
                    key={item.subject}
                    style={styles.statRow}
                  >
                    <Text style={styles.statSubject}>
                      {item.subject}
                    </Text>

                    <Text style={styles.statCount}>
                      {item.notesCount}
                    </Text>
                  </View>
                ))
              )}
            </View>

            <Text style={styles.historyTitle}>
              История заметок
            </Text>

            {notesLoading && (
              <Text style={styles.muted}>
                Загружаем заметки...
              </Text>
            )}

            {!notesLoading &&
              (!notes || notes.length === 0) && (
                <Text style={styles.empty}>
                  Заметок пока нет
                </Text>
              )}
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <View style={styles.noteHeader}>
              <Text style={styles.noteSubject}>
                {item.lessonTitle ??
                  lessons?.find(
                    (lesson) =>
                      lesson.id === item.lessonId
                  )?.title ??
                  'Предмет'}
              </Text>

              <Text style={styles.noteDate}>
                {new Date(
                  item.createdAt
                ).toLocaleDateString('ru-RU')}
              </Text>
            </View>

            {editingId === item.id ? (
              <View>
                <TextInput
                  style={styles.editInput}
                  value={editingText}
                  onChangeText={setEditingText}
                  multiline
                  textAlignVertical="top"
                />

                {editError && (
                  <Text style={styles.serverError}>
                    {editError}
                  </Text>
                )}

                <View style={styles.actions}>
                  <Pressable
                    style={styles.saveButton}
                    onPress={() =>
                      saveEdit(item.id)
                    }
                  >
                    <Text
                      style={styles.saveButtonText}
                    >
                      Сохранить
                    </Text>
                  </Pressable>

                  <Pressable
                    style={styles.cancelButton}
                    onPress={cancelEditing}
                  >
                    <Text
                      style={styles.cancelButtonText}
                    >
                      Отмена
                    </Text>
                  </Pressable>
                </View>
              </View>
            ) : (
              <>
                <Text style={styles.noteText}>
                  {item.text}
                </Text>

                <Pressable
                  onPress={() =>
                    startEditing(item)
                  }
                >
                  <Text style={styles.editButton}>
                    Изменить
                  </Text>
                </Pressable>
              </>
            )}
          </View>
        )}
        ListFooterComponent={
          <View style={{ height: 30 }} />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#151515',
  },

  subtitle: {
    marginTop: 6,
    marginBottom: 20,
    fontSize: 15,
    color: '#777',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#171923',
    marginBottom: 16,
  },

  dropdown: {
    height: 50,
    borderWidth: 1,
    borderColor: '#E1E3EA',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dropdownText: {
    fontSize: 15,
    color: '#171923',
  },

  dropdownPlaceholder: {
    fontSize: 15,
    color: '#9A9DA8',
  },

  arrow: {
    fontSize: 12,
    color: '#6B7280',
  },

  dropdownList: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#E1E3EA',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },

  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F1F5',
  },

  dropdownItemText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#171923',
  },

  dropdownItemInfo: {
    marginTop: 3,
    fontSize: 12,
    color: '#8A8D99',
  },

  textarea: {
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#E1E3EA',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    backgroundColor: '#FFFFFF',
  },

  inputError: {
    borderColor: '#E53935',
  },

  serverError: {
    color: '#E53935',
    fontSize: 13,
    marginBottom: 10,
  },

  historyTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#171923',
    marginTop: 4,
    marginBottom: 12,
  },

  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },

  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  noteSubject: {
    fontSize: 16,
    fontWeight: '700',
    color: '#294DE0',
    flex: 1,
  },

  noteDate: {
    fontSize: 12,
    color: '#999',
  },

  noteText: {
    fontSize: 15,
    color: '#333',
    lineHeight: 21,
    marginBottom: 12,
  },

  editButton: {
    color: '#294DE0',
    fontSize: 14,
    fontWeight: '700',
  },

  editInput: {
    minHeight: 90,
    borderWidth: 1,
    borderColor: '#294DE0',
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },

  actions: {
    flexDirection: 'row',
    gap: 10,
  },

  saveButton: {
    backgroundColor: '#294DE0',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  cancelButton: {
    backgroundColor: '#E8ECFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },

  cancelButtonText: {
    color: '#294DE0',
    fontWeight: '700',
  },

  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F1F5',
  },

  statSubject: {
    fontSize: 14,
    color: '#333',
  },

  statCount: {
    minWidth: 32,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
    color: '#294DE0',
  },

  muted: {
    color: '#888',
    fontSize: 14,
  },

  empty: {
    textAlign: 'center',
    color: '#888',
    marginVertical: 20,
  },
});