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
var Vehicle = /** @class */ (function () {
    function Vehicle(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    Vehicle.prototype.slowDown = function (amount) {
        this.speed = Math.max(0, this.speed - amount);
        console.log("Toc do giam con ".concat(this.speed, " km/h"));
    };
    Vehicle.prototype.speedUp = function (amount) {
        this.speed += amount;
        console.log("Toc do tang len ".concat(this.speed, " km/h"));
    };
    Vehicle.prototype.showSpeed = function () {
        console.log("Toc do hien tai: ".concat(this.speed, " km/h"));
    };
    return Vehicle;
}());
var Bicycle = /** @class */ (function (_super) {
    __extends(Bicycle, _super);
    function Bicycle(name, speed, id, gear) {
        var _this = _super.call(this, name, speed, id) || this;
        _this.gear = gear;
        return _this;
    }
    Bicycle.prototype.changeGear = function (newGear) {
        this.gear = newGear;
        console.log("So banh xe hien tai: ".concat(this.gear));
    };
    Bicycle.prototype.showInfo = function () {
        console.log("Ten xe: ".concat(this.name, ", Toc do: ").concat(this.speed, " km/h, ID: ").concat(this.id, ", So banh xe: ").concat(this.gear));
    };
    return Bicycle;
}(Vehicle));
var speedBike = new Vehicle("Xe dap the thao", 30, 1);
speedBike.showSpeed();
speedBike.slowDown(10);
speedBike.speedUp(15);
var bike1 = new Bicycle("Xe dap the thao", 20, 999, 2);
bike1.showInfo();
