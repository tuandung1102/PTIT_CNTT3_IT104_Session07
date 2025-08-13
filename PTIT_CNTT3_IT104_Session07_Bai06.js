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
        console.log("".concat(this.userName, " \u0111\u0103ng nh\u1EADp th\u00E0nh c\u00F4ng!"));
    };
    Account.prototype.logout = function () {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("".concat(this.userName, " \u0111\u00E3 \u0111\u0103ng xu\u1EA5t!"));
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
            console.log("T\u00E0i kho\u1EA3n ".concat(this.userName, " \u0111\u00E3 b\u1ECB kh\u00F3a!"));
        }
    };
    User.prototype.setStatus = function (status) {
        this.status = status;
    };
    User.prototype.getStatus = function () {
        return this.status;
    };
    return User;
}(Account));
var Admin = /** @class */ (function (_super) {
    __extends(Admin, _super);
    function Admin(id, userName, password, isLogin, role) {
        return _super.call(this, id, userName, password, isLogin, role) || this;
    }
    Admin.prototype.banUser = function (user) {
        user.setStatus("banned");
        console.log("T\u00E0i kho\u1EA3n ".concat(user.userName, " \u0111\u00E3 b\u1ECB kh\u00F3a!"));
    };
    return Admin;
}(Account));
var user1 = new User(1, "user1", "password123", false, "user", "active");
console.log("Tr\u1EA1ng th\u00E1i ban \u0111\u1EA7u c\u1EE7a ".concat(user1.userName, ": ").concat(user1.getStatus()));
user1.login();
var admin1 = new Admin(2, "admin1", "adminpass", false, "admin");
admin1.banUser(user1);
console.log("Tr\u1EA1ng th\u00E1i sau khi b\u1ECB kh\u00F3a c\u1EE7a ".concat(user1.userName, ": ").concat(user1.getStatus()));
user1.login();
user1.logout();
