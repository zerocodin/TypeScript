"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const coffeeFlavours = ["cold", "hot"];
const coffeePrice = [12, 23];
const rating = [23, 4.5];
const menu = [
    { name: "cold", price: 120 },
    { name: "hot", price: 300 },
];
// read only
const cities = ["Bogura", "Dinajpur"];
// cities.push('Dhaka') //wrong approach
const table = [
    [1, 2, 3, 4],
    [1, 2, 3],
];
// tuples
let coffeeTuple;
coffeeTuple = ["cold", 20];
coffeeTuple = ["hot", 45];
let userInfo;
userInfo = ["ayaan", 24];
userInfo = ["wafi", 24, true];
// read only tuples
const location = [28.34, 34.65];
const coffeeItems = ["cold", 345];
// enum data type
var CupSize;
(function (CupSize) {
    CupSize[CupSize["SMALL"] = 0] = "SMALL";
    CupSize[CupSize["MEDIUM"] = 1] = "MEDIUM";
    CupSize[CupSize["LARGE"] = 2] = "LARGE";
})(CupSize || (CupSize = {}));
const size = CupSize.LARGE;
var Status;
(function (Status) {
    Status[Status["PENDING"] = 100] = "PENDING";
    Status[Status["SERVED"] = 101] = "SERVED";
    Status[Status["CANCELLED"] = 102] = "CANCELLED";
})(Status || (Status = {}));
var CoffeeType;
(function (CoffeeType) {
    CoffeeType["COLD"] = "cold";
    CoffeeType["HOT"] = "hot";
})(CoffeeType || (CoffeeType = {}));
function makeCoffee(type) {
    console.log(`Making : ${type}`);
}
makeCoffee(CoffeeType.COLD);
// makeCoffee('cold') // wrong
var RandomEnum;
(function (RandomEnum) {
    RandomEnum[RandomEnum["ID"] = 1] = "ID";
    RandomEnum["NAME"] = "coffee";
})(RandomEnum || (RandomEnum = {}));
var Sugars;
(function (Sugars) {
    Sugars[Sugars["LOW"] = 1] = "LOW";
    Sugars[Sugars["MEDIUM"] = 2] = "MEDIUM";
    Sugars[Sugars["HIGH"] = 3] = "HIGH";
})(Sugars || (Sugars = {}));
const s = Sugars.MEDIUM;
let t = ["coffee", 10];
t.push("extra");
//# sourceMappingURL=arrayEnum.js.map