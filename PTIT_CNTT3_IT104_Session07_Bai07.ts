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

class SavingAccount extends Account {
    public interestRate: number;

    constructor(accountNumber: string, balance: number = 0, status: string = 'active', interestRate: number = 0.05) {
        super(accountNumber, balance, status);
        this.interestRate = interestRate;
    }

    public withdraw(amount: number): void {
        if (amount > 0 && this._balance - amount >= 0) {
            this._balance -= amount;
            this._history.push(`Withdrew ${amount}. New balance: ${this._balance}`);
        } else {
            console.log("Cannot withdraw: insufficient funds or invalid amount");
        }
    }
}

const sa = new SavingAccount("123456789", 1000);

sa.deposit(500);     
sa.withdraw(300);   
sa.withdraw(1500);   

sa.showHistory();