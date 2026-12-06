function getThing(kind: string | number) {
	if (typeof kind === "string") {
		return `Makind ${kind} coffee`;
	}
	return `Coffee order is : ${kind}`;
}

function serveCoffee(msg?: string) {
	if (msg) {
		return `Serving ${msg}`;
	}

	return `Serving default normal coffee`;
}

function orderCoffee(size: "small" | "medium" | "large" | number) {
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

function serve(coffee: NormalCoffee | Cutting) {
	if (coffee instanceof NormalCoffee) {
		return coffee.serve();
	}
}

type CoffeeOrder = {
	type: string;
	suger: number;
};

function isCoffeeOrder(obj: any): obj is CoffeeOrder {
	return (
		typeof obj === "object" &&
		obj != null &&
		typeof obj.type === "string" &&
		typeof obj.sugar === "number"
	);
}

function serverOrder(item: CoffeeOrder | string) {
	if (isCoffeeOrder(item)) {
		return `Serving ${item.type} coffee with ${item.suger} sugar`;
	}

	return `Serving custom coffee:${item}`;
}

type MasalaCoffee = { type: "masala"; spicelevel: number };
type HotCoffee = { type: "hot"; amount: number };
type ColdCoffee = { type: "cold"; aroma: number };

type Coffee = MasalaCoffee | HotCoffee | ColdCoffee

function MakeCoffee(order:Coffee){
	switch(order.type){
		case "masala":
			return `Masala coffee`
			break
		case 'hot':
			return `Hot coffee`
			break
		case 'cold':
			return 	`Cold coffee`
			break
	}
}


function brew(order:MasalaCoffee | HotCoffee){
	if('spicelevel' in order){

	}
}

function isStringArray(arr:unknown):arr is string[]{
	
}