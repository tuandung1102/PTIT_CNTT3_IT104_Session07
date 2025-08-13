abstract class Animal{
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract makeNoise(): void;

    public printName(): void {
        console.log(`Ten dong vat: ${this.name}`);
    }
}

class Cat extends Animal{
    constructor(name: string) {
        super(name);
    }

    public makeNoise(): void {
        console.log("Meo meo");
    }
}

class Dog extends Animal{
    constructor(name: string) {
        super(name);
    }

    public makeNoise(): void {
        console.log("Gau gau");
    }
}

const cat = new Cat("Mimi");
cat.printName();
cat.makeNoise();
const dog = new Dog("Bobby");
dog.printName();    
dog.makeNoise();