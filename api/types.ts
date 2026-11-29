export type Lesson = {
  id: number;
  title: string;
  type: string;
  teacher: string;
  room: string;
  time: string;
  endTime: string;
  day: string;
};

export type Note = {
  id: number;
  lessonId: number;
  lessonTitle?: string;
  text: string;
  createdAt: string;
};

export type NewNote = {
  lessonId: number;
  text: string;
  author?: string;
};

export type NoteStat = {
  subject: string;
  notesCount: number;
};