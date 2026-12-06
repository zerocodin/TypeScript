type CoffeeOrder = {
	type: string;
	sugar: number;
	strong: boolean;
};

function makeCoffee(order: CoffeeOrder) {
	console.log(order);
}

function serveCoffee(order: CoffeeOrder) {
	console.log(order);
}

type CoffeeRecipe = {
	water: number;
	milk: number;
};

class HotCoffee implements CoffeeRecipe {
	water = 100;
	milk = 50;
}

interface CupSize {
	size: "small" | "large";
}

class Coffee implements CupSize {
	size: "small" | "large" = "large";
}

/*
type Response = {ok:true}|{ok:false}
class myRes implements Response{
    ok:boolean = true
}
*/

type CoffeeType = 'hot'|'cold'|'normal'

function orderCoffee(t:CoffeeType){
    console.log(t);
}

// INTERSECTION
type BaseCoffee = {coffeeSeed:number}
type Extra = {ice:number}

type IceCoffee = BaseCoffee & Extra

const cup:IceCoffee = {
    coffeeSeed:15,
    ice:3
}

type User = {
    username:string;
    bio?:string;
}

const u1:User = {username:'Ayaan'}
const u2:User = {username:'Ayaan', bio:"@ayaan"}

type Config = {
    readonly appName:string;
    version:number
}

const cfg:Config={
    appName:'Demo App',
    version:1
}

// cfg.appName = 'upgrade version'