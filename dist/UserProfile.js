"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserProfile = void 0;
class UserProfile {
    user;
    notebooks;
    constructor(user) {
        this.user = user;
        this.notebooks = [];
    }
    addNotebook(notebook) {
        this.notebooks.push(notebook);
        console.log(`Notebook "${notebook.title}" added to user.`);
    }
    removeNotebook(notebookId) {
        const index = this.notebooks.findIndex((nb) => nb.id === notebookId);
        if (index !== -1) {
            const notebook = this.notebooks[index];
            if (notebook) {
                console.log(`Notebook "${notebook.title}" removed.`);
            }
            this.notebooks.splice(index, 1);
        }
        else {
            console.log(`Notebook ID ${notebookId} not found.`);
        }
    }
    getAllNotebooks() {
        return this.notebooks;
    }
    displayProfile() {
        this.user.displayInfo();
        console.log(`Notebooks: ${this.notebooks.length}`);
        this.notebooks.forEach((nb) => nb.displayInfo());
    }
}
exports.UserProfile = UserProfile;
//# sourceMappingURL=UserProfile.js.map