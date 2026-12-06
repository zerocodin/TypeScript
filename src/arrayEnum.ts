const coffeeFlavours: string[] = ["cold", "hot"];
const coffeePrice: number[] = [12, 23];

const rating: Array<number> = [23, 4.5];

type coffee = {
	name: string;
	price: number;
};

const menu: coffee[] = [
	{ name: "cold", price: 120 },
	{ name: "hot", price: 300 },
];

// read only
const cities: readonly string[] = ["Bogura", "Dinajpur"];
// cities.push('Dhaka') //wrong approach

const table: number[][] = [
	[1, 2, 3, 4],
	[1, 2, 3],
];

// tuples
let coffeeTuple: [string, number];

coffeeTuple = ["cold", 20];
coffeeTuple = ["hot", 45];

let userInfo: [string, number, boolean?];

userInfo = ["ayaan", 24];
userInfo = ["wafi", 24, true];

// read only tuples
const location: readonly [number, number] = [28.34, 34.65];

const coffeeItems: [name: string, price: number] = ["cold", 345];

// enum data type
enum CupSize {
	SMALL,
	MEDIUM,
	LARGE,
}

const size = CupSize.LARGE;

enum Status {
	PENDING = 100,
	SERVED, //101
	CANCELLED, //102
}

enum CoffeeType {
	COLD = "cold",
	HOT = "hot",
}

function makeCoffee(type: CoffeeType) {
	console.log(`Making : ${type}`);
}

makeCoffee(CoffeeType.COLD);
// makeCoffee('cold') // wrong

enum RandomEnum {
	ID = 1,
	NAME = "coffee",
}

const enum Sugars {
	LOW = 1,
	MEDIUM = 2,
	HIGH = 3,
}

const s = Sugars.MEDIUM;

let t: [string, number] = ["coffee", 10];
t.push("extra");
