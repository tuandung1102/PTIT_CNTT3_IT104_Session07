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
    function Account(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    Account.prototype.login = function () {
        this.isLogin = true;
        console.log("".concat(this.userName, " dang nhap thanh cong!"));
    };
    Account.prototype.logout = function () {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("".concat(this.userName, " da dang xuat!"));
        }
    };
    return Account;
}());
var User = /** @class */ (function (_super) {
    __extends(User, _super);
    function User(id, userName, password, isLogin, role, status) {
        var _this = _super.call(this, id, userName, password, isLogin, role) || this;
        _this.status = status;
        return _this;
    }
    User.prototype.login = function () {
        if (this.status === "active") {
            _super.prototype.login.call(this);
        }
        else if (this.status === "banned") {
            console.log("Tai khoan da bi khoa");
        }
    };
    return User;
}(Account));
var user1 = new User(1, "user1", "password123", false, "user", "active");
user1.login();
