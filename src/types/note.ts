export type NoteType = "default" | "confirmation";

export interface Note {
  noteId: string;
  noteTitle: string;
  noteContent: string;
  createdAt: string;
  updatedAt: string;
  isCompleted: boolean;
  type: NoteType;
}

export interface NoteStatistics {
  total: number;
  incomplete: number;
}