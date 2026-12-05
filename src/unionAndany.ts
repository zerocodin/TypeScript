let followers: number | string = "1M";

let apiRequestStatus: "pending" | "success" | "error" = "pending";
apiRequestStatus = "success";

let airlineSeat: "aisle" | "window" | "middle" = "aisle";
airlineSeat = "middle";

const orders = ["12", "23", "56", "67"];

let currentOrder: string | undefined;

for (let order of orders) {
	if (order === "23") {
		currentOrder = order;
		break;
	}
}

console.log(currentOrder);
