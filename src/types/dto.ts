import type { Note } from "./note.js";

type StartsWithUppercase<StringPart extends string> =
  StringPart extends Uncapitalize<StringPart> ? false : true;

type CamelToSnake<Text extends string> =
  Text extends `${infer CurrentChar}${infer RestOfString}`
    ? StartsWithUppercase<RestOfString> extends true
      ? `${Uncapitalize<CurrentChar>}_${CamelToSnake<RestOfString>}`
      : `${Uncapitalize<CurrentChar>}${CamelToSnake<RestOfString>}`
    : Text;

type MapToSnakeCaseDTO<T> = {
  [K in keyof T as CamelToSnake<K & string>]: T[K];
};

type SnakeToCamel<T extends string> = T extends `${infer Prefix}_${infer Rest}`
  ? `${Prefix}${Capitalize<SnakeToCamel<Rest>>}`
  : T;

type MapToCamelCaseDomain<T> = {
  [K in keyof T as SnakeToCamel<K & string>]: T[K];
};

export type NoteServerDTO = MapToSnakeCaseDTO<Note>;
export type ReconstructedNote = MapToCamelCaseDomain<NoteServerDTO>;

export function mapToDTO(data: ReconstructedNote): NoteServerDTO {
  return {
    note_id: data.noteId,
    note_title: data.noteTitle,
    note_content: data.noteContent,
    created_at: data.createdAt,
    updated_at: data.updatedAt,
    is_completed: data.isCompleted,
    type: data.type,
  };
}

export function mapFromDTO(data: NoteServerDTO): ReconstructedNote {
  return {
    noteId: data.note_id,
    noteTitle: data.note_title,
    noteContent: data.note_content,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
    isCompleted: data.is_completed,
    type: data.type,
  };
}
