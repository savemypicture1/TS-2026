import type { Note, NoteType } from "../types/note.js";

export abstract class BaseNote implements Note {
  noteId: string;
  noteTitle: string;
  noteContent: string;
  createdAt: string;
  updatedAt: string;
  isCompleted: boolean;
  type: NoteType;

  constructor(data: Note) {
    this.noteId = data.noteId;
    this.noteTitle = data.noteTitle;
    this.noteContent = data.noteContent;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
    this.isCompleted = data.isCompleted;
    this.type = data.type;
  }

  abstract canEdit(): boolean;
  abstract canDelete(): boolean;
}
