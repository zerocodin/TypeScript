"use strict";
/*
class Coffee{
    flavour:string;
    price:number

    // constructor(flavour:string, price:number){
    //     this.flavour = flavour
    //     this.price = price
    // }

    constructor(flavour:string){
        this.flavour = flavour
        // this.price = price
    }
}

const coldCoffee = new Coffee('HOT')
coldCoffee.flavour = 'Cold'
*/
Object.defineProperty(exports, "__esModule", { value: true });
class Coffee {
    flavor = 'hot';
    secretingredients = 'red solt';
    reveal() {
        return this.secretingredients;
    }
}
const c = new Coffee();
console.log(c.reveal());
class Shop {
    shopName = 'Coffee corner';
}
class Branch extends Shop {
    getName() {
        return this.shopName;
    }
}
new Branch().getName();
class Walet {
    #balance = 100;
    getBalance() {
        return this.#balance;
    }
}
const w = new Walet();
console.log(w.getBalance());
class Cup {
    capacity = 250;
    constructor(capacity) {
        this.capacity = capacity;
    }
}
class MordernCoffee {
    _sugar = 2;
    get sugar() {
        return this._sugar;
    }
    set sugar(val) {
        if (val > 5)
            throw new Error('Too sweet');
        this._sugar = val;
    }
}
const cc = new MordernCoffee();
cc.sugar = 5;
class OneCoffee {
    flavour;
    static shopName = 'Coffee Shop';
    constructor(flavour) {
        this.flavour = flavour;
    }
}
console.log(OneCoffee.shopName);
// abstract class
class Drink {
}
class MyCoffee extends Drink {
    make() {
        console.log('Brewing coffee');
    }
}
class Heater {
    heat() { }
}
class CoffeeMaker {
    heater;
    constructor(heater) {
        this.heater = heater;
    }
    make() {
        this.heater.heat;
    }
}
//# sourceMappingURL=opp.js.map