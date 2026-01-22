"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _Cloudstaffer_email;
Object.defineProperty(exports, "__esModule", { value: true });
;
class Logprog {
    constructor(name, cpNUm) {
        this.name = name;
        this.cpNum = cpNUm;
    }
    get phoneNum() {
        return this.cpNum;
    }
    set phoneNum(cpNum) {
        this.cpNum = cpNum;
    }
}
class Cloudstaffer {
    get empEmail() {
        return __classPrivateFieldGet(this, _Cloudstaffer_email, "f");
    }
    set empEmail(email) {
        __classPrivateFieldSet(this, _Cloudstaffer_email, email, "f");
    }
    constructor(username, email, fullname, address) {
        _Cloudstaffer_email.set(this, void 0);
        this.username = username;
        __classPrivateFieldSet(this, _Cloudstaffer_email, email, "f");
        this.fullname = fullname;
        this.address = address;
    }
    employeeDetails() {
        return `Hello I am ${this.username} and full name ${this.fullname} how can I help you?`;
    }
    static getEmployeeCount() {
        return 2;
    }
}
_Cloudstaffer_email = new WeakMap();
class Manager extends Cloudstaffer {
    constructor(username, email, fullname, address) {
        super(username, email, fullname, address);
    }
    employeeDetails() {
        return `Hello I am ${this.username} and an manager my name is ${this.fullname} how can I help you?`;
    }
}
let alvin = new Manager("AlvinS", "AlvinS@cloudstaff.com", "Alvin Salenga", { street: "Idunno", city: "Idunno", state: "Idunno", pin: "Idunno" });
let AlvinS = alvin.employeeDetails();
let patrick = new Cloudstaffer("PatrickPer", "patrickper@cloudstaff.com", "Patrick John C. Perez", { street: "Blk 5 Lot 34", city: "San Pernandu", state: "Pampanga", pin: "Idunno" });
let Francis = new Cloudstaffer("FrancisPer", "francisper@cloudstaff.com", "Francis Joshua C. Perez", { street: "Blk 5 Lot 34", city: "San Pernandu", state: "Pampanga", pin: "Idunno" });
let francper = Francis.employeeDetails();
let patrickper = patrick.employeeDetails();
Francis.empEmail = "francisjoshperez203@gmail.com";
Cloudstaffer.getEmployeeCount();
console.log(Cloudstaffer.getEmployeeCount());
let sean = new Logprog("Sean", "0920314892");
sean.phoneNum = "++2666961";
console.log(sean.name + " " + sean.cpNum);
//# sourceMappingURL=classes.js.map