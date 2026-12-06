"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chai = {
    name: 'Hot chai',
    price: 20,
    isCold: false,
};
// {
//     name:string;
//     price:number;
//     isCold:boolean
// }
let coffee;
coffee = {
    name: 'Cold coffee',
    price: 120,
    isHot: false
};
const coldCoffee = {
    name: 'cold coffee',
    price: 120,
    ingredients: ['ice', 'coffee bean']
};
let smallCup = { size: '200ml' };
let bigCup = { size: '500ml', material: 'steel' };
smallCup = bigCup;
const tea = { brewTime: 5, leaves: 'Bangladeshi' };
const coffeeBrew = tea;
const u = {
    username: 'coffee123',
    password: '123'
};
const updateChai = (updates) => {
    console.log('updating chai with ', updates);
};
updateChai({ price: 25 });
updateChai({ isHot: false });
updateChai({});
const placeOrder = (order) => {
    console.log(order);
};
placeOrder({
    name: 'Cold Coffee',
    quantity: 5
});
const coffeeInfo = {
    name: 'Cold coffee',
    price: 120
};
//# sourceMappingURL=object.js.map