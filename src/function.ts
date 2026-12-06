function makeCoffee(type: string, cups: number) {
	console.log(`Making ${cups} cups of ${type}`);
}
makeCoffee("Cold", 2);

function getCoffeePrice(): number {
	return 25;
}

function makeOrder(order: string) {
	if (!order) {
		return null;
	}
	return order;
}

function logCoffee(): void {
	console.log("Coffee is ready");
}

/*
function orderCoffee(type?:string){

}
*/

function orderCoffee(type: string = "cold") {}

function createCoffee(order: {
	type: string;
	sugar: number;
	size: "small" | "large";
}): number {
	return 4;
}

