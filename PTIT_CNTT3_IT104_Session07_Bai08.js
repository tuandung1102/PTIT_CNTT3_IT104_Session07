var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Account = /** @class */ (function () {
    function Account(accountNumber, balance, status) {
        if (balance === void 0) { balance = 0; }
        if (status === void 0) { status = 'active'; }
        this.accountNumber = accountNumber;
        this._balance = balance;
        this._history = [];
        this._status = status;
    }
    Account.prototype.deposit = function (amount) {
        if (amount > 0) {
            this._balance += amount;
            this._history.push("Deposited ".concat(amount, ". New balance: ").concat(this._balance));
        }
        else {
            console.log("Invalid deposit amount");
        }
    };
    Account.prototype.withdraw = function (amount) {
        if (amount > 0) {
            this._balance -= amount;
            this._history.push("Withdrew ".concat(amount, ". New balance: ").concat(this._balance));
        }
        else {
            console.log("Invalid withdrawal amount");
        }
    };
    Account.prototype.showHistory = function () {
        for (var _i = 0, _a = this._history; _i < _a.length; _i++) {
            var entry = _a[_i];
            console.log(entry);
        }
    };
    return Account;
}());
var CheckingAccount = /** @class */ (function (_super) {
    __extends(CheckingAccount, _super);
    function CheckingAccount(accountNumber, balance, status, overdraftLimit) {
        if (balance === void 0) { balance = 0; }
        if (status === void 0) { status = 'active'; }
        if (overdraftLimit === void 0) { overdraftLimit = 500; }
        var _this = _super.call(this, accountNumber, balance, status) || this;
        _this.overdraftLimit = overdraftLimit;
        return _this;
    }
    CheckingAccount.prototype.withdraw = function (amount) {
        if (amount > 0 && this._balance - amount >= -this.overdraftLimit) {
            this._balance -= amount;
            this._history.push("Withdrew ".concat(amount, ". New balance: ").concat(this._balance));
        }
        else {
            console.log("Cannot withdraw: exceeds overdraft limit or invalid amount");
        }
    };
    return CheckingAccount;
}(Account));
var ca = new CheckingAccount("987654321", 1000, "active", 500);
ca.deposit(300);
ca.withdraw(1000);
ca.withdraw(600);
ca.withdraw(300);
ca.showHistory();
