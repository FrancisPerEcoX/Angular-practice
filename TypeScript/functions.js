"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function add(num1, num2, num3) {
    return num3 ? num3 + num1 + num2 : num1 + num2;
}
function adddingg(num1, num2, num3 = 10) {
    return num1 - num2 - num3;
}
const email = (firstname, secondpart, at = "@cloudstaff.com") => firstname + secondpart + at;
let cloudstaffEmail = email("Francisper", "03");
console.log(cloudstaffEmail);
function addin(num1, num2, num3 = 10) {
    return num1 + num2 + num3;
}
function adding(num1, num2, ...num3) {
    return num1 + num2 + num3.reduce((a, b) => a + b, 0);
}
let listnums = [3, 3, 3];
const multiply = (num1, num2, ...num3) => num1 * num2 * num3.reduce((a, b) => a * b);
console.log(multiply(1, 1, ...listnums));
//# sourceMappingURL=functions.js.map