export function SanitizeInput(
  target: object,
  propertyKey: string,
  descriptor: PropertyDescriptor,
): void {
  const original = descriptor.value;

  descriptor.value = function (...args: any[]) {
    for (const arg of args) {
      if (arg && typeof arg === "object") {
        const obj = arg as Record<string, unknown>;
        if (typeof obj.noteTitle === "string")
          obj.noteTitle = obj.noteTitle.trim();
        if (typeof obj.noteContent === "string")
          obj.noteContent = obj.noteContent.trim();
      }
    }

    return original.apply(this, args);
  };
}

export function ValidateNotEmpty(
  target: object,
  propertyKey: string,
  descriptor: PropertyDescriptor,
): void {
  const original = descriptor.value;

  descriptor.value = function (...args: any[]) {
    for (const arg of args) {
      if (arg && typeof arg === "object") {
        const obj = arg as Record<string, unknown>;
        if (typeof obj.noteTitle === "string" && obj.noteTitle === "") {
          throw new Error("Note title cannot be empty");
        }
        if (typeof obj.noteContent === "string" && obj.noteContent === "") {
          throw new Error("Note content cannot be empty");
        }
      }
    }

    return original.apply(this, args);
  };
}

export function AutoUpdateTimestamp(
  target: object,
  propertyKey: string,
  descriptor: PropertyDescriptor,
): void {
  const original = descriptor.value;

  descriptor.value = function (...args: any[]) {
    const result = original.apply(this, args);
    if (result && typeof result === "object" && "updatedAt" in result) {
      result.updatedAt = new Date().toISOString();
    }

    return result;
  };
}
