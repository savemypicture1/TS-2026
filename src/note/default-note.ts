import { BaseNote } from "./base-note.js";

export class DefaultNote extends BaseNote {
  readonly type = "default" as const;

  canEdit(): boolean {
    return true;
  }

  canDelete(): boolean {
    return true;
  }
}
