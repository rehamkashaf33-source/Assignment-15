import { User } from "./User";
import { NoteBook } from "./NoteBook";
export declare class Admin extends User {
    private role;
    constructor(id: number, name: string, email: string, password: string, phone: string, age: number, role?: string);
    manageNotes(notebook: NoteBook): void;
    displayInfo(): void;
}
//# sourceMappingURL=Admin.d.ts.map