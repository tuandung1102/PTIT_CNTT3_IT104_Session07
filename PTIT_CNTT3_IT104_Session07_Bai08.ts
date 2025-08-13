class Account {
    public accountNumber: string;
    protected _balance: number;
    protected _history: string[];
    protected _status: string;

    constructor(accountNumber: string, balance: number = 0, status: string = 'active') {
        this.accountNumber = accountNumber;
        this._balance = balance;
        this._history = [];
        this._status = status;
    }

    public deposit(amount: number): void {
        if (amount > 0) {
            this._balance += amount;
            this._history.push(`Deposited ${amount}. New balance: ${this._balance}`);
        } else {
            console.log("Invalid deposit amount");
        }
    }

    public withdraw(amount: number): void {
        if (amount > 0) {
            this._balance -= amount;
            this._history.push(`Withdrew ${amount}. New balance: ${this._balance}`);
        } else {
            console.log("Invalid withdrawal amount");
        }
    }

    public showHistory(): void {
        for (const entry of this._history) {
            console.log(entry);
        }
    }
}

class CheckingAccount extends Account {
    public overdraftLimit: number;

    constructor(accountNumber: string, balance: number = 0, status: string = 'active', overdraftLimit: number = 500) {
        super(accountNumber, balance, status);
        this.overdraftLimit = overdraftLimit;
    }

    public withdraw(amount: number): void {
        if (amount > 0 && this._balance - amount >= -this.overdraftLimit) {
            this._balance -= amount;
            this._history.push(`Withdrew ${amount}. New balance: ${this._balance}`);
        } else {
            console.log("Cannot withdraw: exceeds overdraft limit or invalid amount");
        }
    }
}

const ca = new CheckingAccount("987654321", 1000, "active", 500);

ca.deposit(300);     
ca.withdraw(1000);  
ca.withdraw(600);    
ca.withdraw(300);     

ca.showHistory();