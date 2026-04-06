
export class User {
  public id: number;
  public name: string;
  protected email: string;
  private password: string;
  public phone: string;
  private _age: number;

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this._age = 0;
    this.age = age; 
  }

  
  get age(): number {
    return this._age;
  }

  set age(value: number) {
    if (value < 18 || value > 60) {
      throw new Error("Age must be between 18 and 60");
    }
    this._age = value;
  }

  
  displayInfo(): void {
    console.log("======= User Info =======");
    console.log(`ID      : ${this.id}`);
    console.log(`Name    : ${this.name}`);
    console.log(`Email   : ${this.email}`);
    console.log(`Phone   : ${this.phone}`);
    console.log(`Age     : ${this._age}`);
    console.log("=========================");
  }
}