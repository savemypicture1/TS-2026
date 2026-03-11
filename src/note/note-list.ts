import type { Note, NoteType, NoteStatistics } from "../types/note.js";
import {
  mapFromDTO,
  mapToDTO,
  type NoteServerDTO,
  type ReconstructedNote,
} from "../types/dto.js";
import {
  SanitizeInput,
  ValidateNotEmpty,
  AutoUpdateTimestamp,
} from "../decorators.js";
import { BaseNote } from "./base-note.js";
import { DefaultNote } from "./default-note.js";
import { ConfirmationNote } from "./confirmation-note.js";

export class NoteList {
  private static idCounter = 0;
  private notes: BaseNote[] = [];

  loadFromServer(serverData: NoteServerDTO[]): void {
    this.notes = serverData.map((dto) => {
      const data = mapFromDTO(dto);

      return data.type === "confirmation"
        ? new ConfirmationNote(data)
        : new DefaultNote(data);
    });
  }

  toDTO(): NoteServerDTO[] {
    return this.notes.map((n) => mapToDTO(n as ReconstructedNote));
  }

  @SanitizeInput
  @ValidateNotEmpty
  addNote(data: {
    noteTitle: string;
    noteContent: string;
    type: NoteType;
  }): BaseNote {
    const now = new Date().toISOString();
    const note: Note = {
      noteId: String(++NoteList.idCounter),
      noteTitle: data.noteTitle,
      noteContent: data.noteContent,
      createdAt: now,
      updatedAt: now,
      isCompleted: false,
      type: data.type,
    };
    const instance =
      note.type === "confirmation"
        ? new ConfirmationNote(note)
        : new DefaultNote(note);
    this.notes.push(instance);

    return instance;
  }

  deleteNote(noteId: string): void {
    const index = this.notes.findIndex((n) => n.noteId === noteId);

    if (!this.notes[index].canDelete())
      throw new Error("Confirmation required to delete this note");

    this.notes.splice(index, 1);
  }

  @AutoUpdateTimestamp
  @SanitizeInput
  @ValidateNotEmpty
  editNote(
    noteId: string,
    data: { noteTitle?: string; noteContent?: string },
  ): BaseNote {
    const note = this.notes.find((n) => n.noteId === noteId);

    if (!note) throw new Error(`Note with id "${noteId}" not found`);

    if (!note.canEdit())
      throw new Error("Confirmation required to edit this note");

    if (data.noteTitle !== undefined) note.noteTitle = data.noteTitle;
    if (data.noteContent !== undefined) note.noteContent = data.noteContent;

    return note;
  }

  getNoteById(noteId: string): BaseNote {
    const note = this.notes.find((n) => n.noteId === noteId);

    if (!note) throw new Error(`Note with id "${noteId}" not found`);

    return note;
  }

  markAsCompleted(noteId: string): void {
    this.getNoteById(noteId).isCompleted = true;
  }

  getStatistics(): NoteStatistics {
    return {
      total: this.notes.length,
      incomplete: this.notes.filter((n) => !n.isCompleted).length,
    };
  }

  search(query: string): BaseNote[] {
    const q = query.toLowerCase();

    return this.notes.filter(
      (n) =>
        n.noteTitle.toLowerCase().includes(q) ||
        n.noteContent.toLowerCase().includes(q),
    );
  }

  sortByStatus(): BaseNote[] {
    return [...this.notes].sort(
      (a, b) => Number(a.isCompleted) - Number(b.isCompleted),
    );
  }

  sortByCreatedAt(): BaseNote[] {
    return [...this.notes].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }
}
