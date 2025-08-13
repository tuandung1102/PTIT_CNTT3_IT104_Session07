class Vehicle{
    protected name: string;
    protected speed: number;
    protected id: number;

    constructor(name: string, speed: number, id: number) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    public slowDown(amount: number): void {
        this.speed = Math.max(0, this.speed - amount);
        console.log(`Toc do giam con ${this.speed} km/h`);
    }

    public speedUp(amount: number): void {
        this.speed += amount;
        console.log(`Toc do tang len ${this.speed} km/h`);
    }

    public showSpeed(): void {
        console.log(`Toc do hien tai: ${this.speed} km/h`);
    }
}

class Bicycle extends Vehicle{
    private gear: number;

    constructor(name: string, speed: number, id: number, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }

    public changeGear(newGear: number): void {
        this.gear = newGear;
        console.log(`So banh xe hien tai: ${this.gear}`);
    }

    public showInfo(): void {
        console.log(`Ten xe: ${this.name}, Toc do: ${this.speed} km/h, ID: ${this.id}, So banh xe: ${this.gear}`);
    }
}

const speedBike = new Vehicle("Xe dap the thao", 30, 1);
speedBike.showSpeed();
speedBike.slowDown(10);
speedBike.speedUp(15);
const bike1 = new Bicycle("Xe dap the thao", 20, 999, 2);
bike1.showInfo();