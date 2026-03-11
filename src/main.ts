import type { NoteServerDTO } from "./types/dto.js";
import { NoteList } from "./note/note-list.js";
import { ConfirmationNote } from "./note/confirmation-note.js";

const mockServerResponse: NoteServerDTO[] = [
  {
    note_id: "1",
    note_title: "Прочитати: Великий Гетсбі (Ф. Скотт Фіцджеральд)",
    note_content:
      "Проаналізувати мотив «зеленого вогника» та крах американської мрії.",
    created_at: "2026-02-01T10:00:00Z",
    updated_at: "2026-02-02T15:30:00Z",
    is_completed: true,
    type: "default",
  },
  {
    note_id: "2",
    note_title: "Купити: На Західному фронті без змін (Е.М. Ремарк)",
    note_content:
      "Звернути увагу на контраст між мирним життям та жахами окопів.",
    created_at: "2026-02-05T09:15:00Z",
    updated_at: "2026-02-05T09:15:00Z",
    is_completed: false,
    type: "confirmation",
  },
  {
    note_id: "3",
    note_title: "Написати есе: Фієста (Е. Хемінґвей)",
    note_content: "Розібрати «принцип айсберга» Хемінґвея.",
    created_at: "2026-02-10T14:20:00Z",
    updated_at: "2026-02-12T11:00:00Z",
    is_completed: false,
    type: "default",
  },
];

const noteList = new NoteList();

noteList.loadFromServer(mockServerResponse);
console.log(noteList.getNoteById("1"));

const newNote = noteList.addNote({
  noteTitle: "  Нова нотатка  ",
  noteContent: "  Зміст нової нотатки  ",
  type: "default",
});
console.log(newNote);

const edited = noteList.editNote("3", { noteTitle: "  Оновлена назва  " });
console.log(edited);

try {
  noteList.editNote("2", { noteTitle: "Без підтвердження" });
} catch (e) {
  console.log((e as Error).message);
}

const confirmNote = noteList.getNoteById("2") as ConfirmationNote;
confirmNote.confirm();
console.log(noteList.editNote("2", { noteContent: "Оновлений зміст" }));

noteList.markAsCompleted("3");
console.log(noteList.getStatistics());
console.log(noteList.search("Хемінґвей"));
console.log(noteList.sortByStatus());
console.log(noteList.sortByCreatedAt());

const toDelete = noteList.getNoteById("2") as ConfirmationNote;
toDelete.confirm();
noteList.deleteNote("2");

console.log(noteList.toDTO());
