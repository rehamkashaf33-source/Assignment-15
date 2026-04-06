import { User } from "./User";
import { Admin } from "./Admin";
import { Note } from "./Note";
import { NoteBook } from "./NoteBook";
import { UserProfile } from "./UserProfile";
import { Storage } from "./Storage";

const user1 = new User(1, "Riham", "riham@email.com", "pass123", "01012345678", 25);
user1.displayInfo();

const admin = new Admin(2, "Ahmed", "ahmed@email.com", "adminpass", "01098765432", 35);
admin.displayInfo();

const note1 = new Note(1, "First Note", "This is my first note content in the system.", user1);
const note2 = new Note(2, "Shopping", "Milk, Bread, Eggs, Butter, and fruits.", user1);
console.log(note1.preview());
console.log(note2.preview());

const notebook1 = new NoteBook(1, "Personal");
notebook1.addNote(note1);
notebook1.addNote(note2);
notebook1.displayInfo();
notebook1.removeNote(2);
notebook1.displayInfo();

admin.manageNotes(notebook1);

const profile = new UserProfile(user1);
profile.addNotebook(notebook1);
profile.displayProfile();

console.log(`Note author: ${note1.userId.name}`);

const userStorage = new Storage<User>();
userStorage.addItem(user1);
userStorage.addItem(admin);
console.log(`Users: ${userStorage.count()}`);

const noteStorage = new Storage<Note>();
noteStorage.addItem(note1);
noteStorage.addItem(note2);
noteStorage.removeItem(0);
console.log(`Notes: ${noteStorage.count()}`);