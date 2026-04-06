import { Note } from "./Note";

export class NoteBook {
  public id: number;
  public title: string;
  private notes: Note[];

  constructor(id: number, title: string) {
    this.id = id;
    this.title = title;
    this.notes = [];
  }

  addNote(note: Note): void {
    this.notes.push(note);
    console.log(`Note "${note.title}" added to "${this.title}".`);
  }

  removeNote(noteId: number): void {
  const index = this.notes.findIndex((n) => n.id === noteId);
  if (index !== -1) {
    const note = this.notes[index];
    if (note) {
      console.log(`Note "${note.title}" removed.`);
    }
    this.notes.splice(index, 1);
  } else {
    console.log(`Note with ID ${noteId} not found.`);
  }
}

  getAllNotes(): Note[] {
    return this.notes;
  }

  displayInfo(): void {
    console.log(`NoteBook: "${this.title}" | Notes: ${this.notes.length}`);
  }
}