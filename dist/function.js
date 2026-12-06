"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function makeCoffee(type, cups) {
    console.log(`Making ${cups} cups of ${type}`);
}
makeCoffee("Cold", 2);
function getCoffeePrice() {
    return 25;
}
function makeOrder(order) {
    if (!order) {
        return null;
    }
    return order;
}
function logCoffee() {
    console.log("Coffee is ready");
}
/*
function orderCoffee(type?:string){

}
*/
function orderCoffee(type = "cold") { }
function createCoffee(order) {
    return 4;
}
//# sourceMappingURL=function.js.map