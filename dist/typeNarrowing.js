"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getThing(kind) {
    if (typeof kind === "string") {
        return `Makind ${kind} coffee`;
    }
    return `Coffee order is : ${kind}`;
}
function serveCoffee(msg) {
    if (msg) {
        return `Serving ${msg}`;
    }
    return `Serving default normal coffee`;
}
function orderCoffee(size) {
    if (size === "small") {
        return `small type coffee`;
    }
    if (size === "medium" || size === "large") {
        return `make extra large coffee`;
    }
    return `coffee order ${size}`;
}
class NormalCoffee {
    serve() {
        return `Servring normal coffee`;
    }
}
class Cutting {
    serve() {
        return `Servering cutting coffee`;
    }
}
function serve(coffee) {
    if (coffee instanceof NormalCoffee) {
        return coffee.serve();
    }
}
function isCoffeeOrder(obj) {
    return (typeof obj === "object" &&
        obj != null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number");
}
function serverOrder(item) {
    if (isCoffeeOrder(item)) {
        return `Serving ${item.type} coffee with ${item.suger} sugar`;
    }
    return `Serving custom coffee:${item}`;
}
function MakeCoffee(order) {
    switch (order.type) {
        case "masala":
            return `Masala coffee`;
            break;
        case 'hot':
            return `Hot coffee`;
            break;
        case 'cold':
            return `Cold coffee`;
            break;
    }
}
function brew(order) {
    if ('spicelevel' in order) {
    }
}
function isStringArray(arr) {
}
//# sourceMappingURL=typeNarrowing.js.map