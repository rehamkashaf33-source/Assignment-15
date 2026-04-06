import { Note } from "./Note";
export declare class NoteBook {
    id: number;
    title: string;
    private notes;
    constructor(id: number, title: string);
    addNote(note: Note): void;
    removeNote(noteId: number): void;
    getAllNotes(): Note[];
    displayInfo(): void;
}
//# sourceMappingURL=NoteBook.d.ts.map