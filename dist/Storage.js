"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
class Storage {
    items;
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
        console.log("Item added.");
    }
    removeItem(index) {
        if (index >= 0 && index < this.items.length) {
            console.log(`Item at index ${index} removed.`);
            this.items.splice(index, 1);
        }
        else {
            console.log(`Invalid index: ${index}`);
        }
    }
    getAllItems() {
        return this.items;
    }
    count() {
        return this.items.length;
    }
}
exports.Storage = Storage;
//# sourceMappingURL=Storage.js.map