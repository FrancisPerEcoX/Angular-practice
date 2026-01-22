

interface Address {

    street: string;
    city: string;
    state: string;
    pin: string;

};


class Logprog {
    name :string;
    cpNum : string;

    constructor(  name: string, cpNUm : string ){
        this.name = name;
        this.cpNum = cpNUm;

    }

    get phoneNum ():string{
        return this.cpNum;

    }
    set phoneNum (cpNum: string) {
        this.cpNum = cpNum
    }

}

class Cloudstaffer  {
    username: string;

    #email: string;

    fullname: string;

    address :Address

    get empEmail(): string {
        return this.#email;
    }

    set empEmail(email: string) {
        this.#email = email;
    }

    constructor(username: string, email: string, fullname: string, address:Address) {
        this.username = username;
        this.#email = email;
        this.fullname = fullname;
        this.address = address;

    }

    

    employeeDetails(): string {
        return `Hello I am ${this.username} and full name ${this.fullname} how can I help you?`
    }

    static getEmployeeCount(): number {
        return 2;
    }

}


class Manager extends Cloudstaffer {
    constructor(username: string, email: string, fullname: string, address: Address) {
        super(username, email, fullname, address)
    }

    employeeDetails(): string {
        return `Hello I am ${this.username} and an manager my name is ${this.fullname} how can I help you?`
    }

}

let alvin = new Manager("AlvinS", "AlvinS@cloudstaff.com", "Alvin Salenga" ,{street:"Idunno", city:"Idunno", state:"Idunno", pin:"Idunno"} )

let AlvinS = alvin.employeeDetails();

let patrick = new Cloudstaffer("PatrickPer", "patrickper@cloudstaff.com", "Patrick John C. Perez", {street:"Blk 5 Lot 34", city:"San Pernandu", state:"Pampanga", pin:"Idunno"});

let Francis = new Cloudstaffer("FrancisPer", "francisper@cloudstaff.com", "Francis Joshua C. Perez", {street:"Blk 5 Lot 34", city:"San Pernandu", state:"Pampanga", pin:"Idunno"});

let francper = Francis.employeeDetails();

let patrickper = patrick.employeeDetails();

Francis.empEmail = "francisjoshperez203@gmail.com"

Cloudstaffer.getEmployeeCount();



console.log(Cloudstaffer.getEmployeeCount());


let sean = new Logprog("Sean", "0920314892");

sean.phoneNum = "++2666961"

console.log(sean.name +" "+ sean.cpNum)