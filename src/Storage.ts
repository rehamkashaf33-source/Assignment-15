export class Storage<T> {
  private items: T[];

  constructor() {
    this.items = [];
  }

  addItem(item: T): void {
    this.items.push(item);
    console.log("Item added.");
  }

  removeItem(index: number): void {
    if (index >= 0 && index < this.items.length) {
      console.log(`Item at index ${index} removed.`);
      this.items.splice(index, 1);
    } else {
      console.log(`Invalid index: ${index}`);
    }
  }

  getAllItems(): T[] {
    return this.items;
  }

  count(): number {
    return this.items.length;
  }
}