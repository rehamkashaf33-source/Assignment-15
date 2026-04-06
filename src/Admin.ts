import { User } from "./User";
import { NoteBook } from "./NoteBook";
import { Note } from "./Note";

export class Admin extends User {
  private role: string;

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
    role: string = "Admin"
  ) {
    super(id, name, email, password, phone, age);
    this.role = role;
  }

  manageNotes(notebook: NoteBook): void {
    console.log(`\n[Admin: ${this.name}] Managing Notes:`);
    const notes = notebook.getAllNotes();
    if (notes.length === 0) {
      console.log("No notes found.");
    } else {
      notes.forEach((note: Note) => {
        console.log(`- [${note.id}] ${note.title} | ${note.preview()}`);
      });
    }
  }

  displayInfo(): void {
    super.displayInfo();
    console.log(`Role    : ${this.role}`);
    console.log("=========================");
  }
}