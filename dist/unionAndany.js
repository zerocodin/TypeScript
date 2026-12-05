"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let followers = "1M";
let apiRequestStatus = "pending";
apiRequestStatus = "success";
let airlineSeat = "aisle";
airlineSeat = "middle";
const orders = ["12", "23", "56", "67"];
let currentOrder;
for (let order of orders) {
    if (order === "23") {
        currentOrder = order;
        break;
    }
}
console.log(currentOrder);
//# sourceMappingURL=unionAndany.js.map