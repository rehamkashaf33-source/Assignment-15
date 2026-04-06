"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoteBook = void 0;
class NoteBook {
    id;
    title;
    notes;
    constructor(id, title) {
        this.id = id;
        this.title = title;
        this.notes = [];
    }
    addNote(note) {
        this.notes.push(note);
        console.log(`Note "${note.title}" added to "${this.title}".`);
    }
    removeNote(noteId) {
        const index = this.notes.findIndex((n) => n.id === noteId);
        if (index !== -1) {
            const note = this.notes[index];
            if (note) {
                console.log(`Note "${note.title}" removed.`);
            }
            this.notes.splice(index, 1);
        }
        else {
            console.log(`Note with ID ${noteId} not found.`);
        }
    }
    getAllNotes() {
        return this.notes;
    }
    displayInfo() {
        console.log(`NoteBook: "${this.title}" | Notes: ${this.notes.length}`);
    }
}
exports.NoteBook = NoteBook;
//# sourceMappingURL=NoteBook.js.map