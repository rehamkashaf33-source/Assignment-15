"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    role;
    constructor(id, name, email, password, phone, age, role = "Admin") {
        super(id, name, email, password, phone, age);
        this.role = role;
    }
    manageNotes(notebook) {
        console.log(`\n[Admin: ${this.name}] Managing Notes:`);
        const notes = notebook.getAllNotes();
        if (notes.length === 0) {
            console.log("No notes found.");
        }
        else {
            notes.forEach((note) => {
                console.log(`- [${note.id}] ${note.title} | ${note.preview()}`);
            });
        }
    }
    displayInfo() {
        super.displayInfo();
        console.log(`Role    : ${this.role}`);
        console.log("=========================");
    }
}
exports.Admin = Admin;
//# sourceMappingURL=Admin.js.map