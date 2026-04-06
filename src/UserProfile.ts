import { User } from "./User";
import { NoteBook } from "./NoteBook";

export class UserProfile {
  private user: User;
  private notebooks: NoteBook[];

  constructor(user: User) {
    this.user = user;
    this.notebooks = [];
  }

  addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
    console.log(`Notebook "${notebook.title}" added to user.`);
  }

  removeNotebook(notebookId: number): void {
  const index = this.notebooks.findIndex((nb) => nb.id === notebookId);
  if (index !== -1) {
    const notebook = this.notebooks[index];
    if (notebook) {
      console.log(`Notebook "${notebook.title}" removed.`);
    }
    this.notebooks.splice(index, 1);
  } else {
    console.log(`Notebook ID ${notebookId} not found.`);
  }
}

  getAllNotebooks(): NoteBook[] {
    return this.notebooks;
  }

  displayProfile(): void {
    this.user.displayInfo();
    console.log(`Notebooks: ${this.notebooks.length}`);
    this.notebooks.forEach((nb) => nb.displayInfo());
  }
}