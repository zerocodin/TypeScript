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

class Coffee{
    public flavor:string = 'hot'
    private secretingredients = 'red solt'

    reveal(){
        return this.secretingredients
    }
}

const c = new Coffee()

console.log(c.reveal());

class Shop{
    protected shopName = 'Coffee corner'
}

class Branch extends Shop{
    getName(){
        return this.shopName
    }
}

new Branch().getName()

class Walet{
    #balance = 100

    getBalance(){
        return this.#balance
    }
}

const w = new Walet()
console.log(w.getBalance());

class Cup {
    readonly capacity:number = 250

    constructor(capacity:number){
        this.capacity = capacity
    }
}

class MordernCoffee{
    private _sugar:number = 2

    get sugar(){
        return this._sugar
    }

    set sugar(val:number){
        if(val>5) throw new Error('Too sweet')
        this._sugar = val
    }
}

const cc = new MordernCoffee()
cc.sugar = 5

class OneCoffee{
    static shopName = 'Coffee Shop'

    constructor(public flavour:string){}
}

console.log(OneCoffee.shopName);

// abstract class
abstract class Drink{
    abstract make():void
}

class MyCoffee extends Drink{
    make(){
        console.log('Brewing coffee');
    }
}

class Heater{
    heat(){}
}

class CoffeeMaker{
    constructor(private heater:Heater){}

    make(){
        this.heater.heat
    }
}