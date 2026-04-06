export declare class User {
    id: number;
    name: string;
    protected email: string;
    private password;
    phone: string;
    private _age;
    constructor(id: number, name: string, email: string, password: string, phone: string, age: number);
    get age(): number;
    set age(value: number);
    displayInfo(): void;
}
//# sourceMappingURL=User.d.ts.map