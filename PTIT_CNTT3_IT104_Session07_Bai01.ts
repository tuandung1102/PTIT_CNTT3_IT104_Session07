class Employee{
    public name: string;
    protected company: string;
    private phone: number;

    constructor(name: string, company: string, phone: number) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    public printInfo(): void {
        console.log(`Name: ${this.name}, Company: ${this.company}, Phone: ${this.phone}`);
    }

    public getPhone(): number {
        return this.phone;
    }
    
    public setPhone(phone: number): void {
        this.phone = phone;
    }

    public getCompany(): string {
        return this.company;
    }
}

class Manager extends Employee{
    private teamSize: number;

   constructor(name: string, company: string, phone: number, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }

    public printInfo(): void {
        super.printInfo();
        console.log(`So luong thanh vien: ${this.teamSize}`);
    }
}

const emp1 = new Employee("Alice", "TechCorp", 123456789);
emp1.printInfo();
const quantity = new Manager("Bob", "TechCorp", 987654321, 5);
quantity.printInfo();
