abstract class Person {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }


    public displayInfo(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    private Id: number;

    constructor(name: string, Id: number) {
        super(name);
        this.Id = Id;
    }

    public displayInfo(): void {
        super.displayInfo();
        console.log(`ID: ${this.Id}`);
    }
}

class Teacher extends Person {
    private subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    public displayInfo(): void {
        super.displayInfo();
        console.log(`Subject: ${this.subject}`);
    }
}

const student = new Student("Alice", 12345);
student.displayInfo();
const teacher = new Teacher("Bob", "Mathematics");
teacher.displayInfo();