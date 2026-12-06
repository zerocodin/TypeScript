"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let response = "42";
let numericLength = response.length;
let bookString = '{"name":"who moved my cheese"}';
let bookObject = JSON.parse(bookString);
console.log(bookObject);
const inputElement = document.getElementById("username");
// any demonstrae
let value;
value = "coffee";
value = [1, 2, 3];
value = 2.5;
value.toUpperCase();
// unknown demonstrate
let newValue;
newValue = "coffee";
newValue = [1, 2, 3];
newValue = 2.5;
// newValue.toUpperCase() // not right case
if (typeof newValue === "string") {
    newValue.toUpperCase();
}
try {
}
catch (error) {
    // console.log(error.message);
    if (error instanceof Error) {
        console.log(error.message);
    }
    console.log("error: ", error);
}
const data = "coffee with me";
const strData = data;
function redirectBasedOnRole(role) {
    if (role === "admin") {
        console.log("Redirecting to admin dashboard");
        return;
    }
    if (role === "user") {
        console.log("Redirecting to user dashbaord");
        return;
    }
    role;
}
function neverReturn() {
    while (true) {
    }
}
//# sourceMappingURL=moreTypes.js.map