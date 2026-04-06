"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    id;
    name;
    email;
    password;
    phone;
    _age;
    constructor(id, name, email, password, phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this._age = 0;
        this.age = age;
    }
    get age() {
        return this._age;
    }
    set age(value) {
        if (value < 18 || value > 60) {
            throw new Error("Age must be between 18 and 60");
        }
        this._age = value;
    }
    displayInfo() {
        console.log("======= User Info =======");
        console.log(`ID      : ${this.id}`);
        console.log(`Name    : ${this.name}`);
        console.log(`Email   : ${this.email}`);
        console.log(`Phone   : ${this.phone}`);
        console.log(`Age     : ${this._age}`);
        console.log("=========================");
    }
}
exports.User = User;
//# sourceMappingURL=User.js.map