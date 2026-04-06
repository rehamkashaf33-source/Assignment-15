import { User } from "./User";
import { NoteBook } from "./NoteBook";
export declare class UserProfile {
    private user;
    private notebooks;
    constructor(user: User);
    addNotebook(notebook: NoteBook): void;
    removeNotebook(notebookId: number): void;
    getAllNotebooks(): NoteBook[];
    displayProfile(): void;
}
//# sourceMappingURL=UserProfile.d.ts.map