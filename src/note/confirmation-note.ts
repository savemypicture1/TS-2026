import { BaseNote } from "./base-note.js";

export class ConfirmationNote extends BaseNote {
  readonly type = "confirmation" as const;
  private confirmed = false;

  confirm(): void {
    this.confirmed = true;
  }

  canEdit(): boolean {
    const allowed = this.confirmed;
    this.confirmed = false;

    return allowed;
  }

  canDelete(): boolean {
    const allowed = this.confirmed;
    this.confirmed = false;

    return allowed;
  }
}
