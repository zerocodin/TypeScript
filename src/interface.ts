interface Coffee {
	flavor: string;
	price: number;
	ice?: boolean;
}

const cold: Coffee = {
	flavor: "cold",
	price: 230,
};

interface Shop {
	readonly id: number;
	name: string;
}

const s: Shop = { id: 1, name: "coffee shop" };
// s.id

interface DiscountCal {
	(price: number): number;
}

const apply50: DiscountCal = (p) => p * 0.5;

interface CoffeeMachine {
	start(): void;
	stop(): void;
}

const machine: CoffeeMachine = {
	start() {
		console.log("start");
	},
	stop() {
		console.log("stop");
	},
};

interface CoffeeRatings {
	[flavor: string]: number;
}

const ratings: CoffeeRatings = {
	cold: 4.5,
	hot: 5.5,
};

interface User {
	name: string;
}

interface User {
	age: number;
}

const u: User = {
	name: "Ayaan",
	age: 24,
};

interface A {
	a: string;
}
interface B {
	b: string;
}
interface C extends A, B {}
