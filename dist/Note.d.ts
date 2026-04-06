import { User } from "./User";
export declare class Note {
    id: number;
    title: string;
    content: string;
    userId: User;
    constructor(id: number, title: string, content: string, userId: User);
    preview(): string;
}
//# sourceMappingURL=Note.d.ts.map