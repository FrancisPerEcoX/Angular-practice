class Cloudstaffer {
    username: string;
    
    #email: string;

    protected fullname: string;

    get empEmail(): string {
        return this.#email;
    }

    set empEmail(email: string) {
        this.#email = email;
    }

    constructor(username:string, email:string, fullname:string){
        this.username=username;
        this.#email=email;
        this.fullname=fullname;

    }
    
    employeeDetails() :string {
        return`Hello I am ${this.username} and full name ${this.fullname} how can I help you?`
    }

    static getEmployeeCount() : number {
        return 2;
    }

}


class Manager extends Cloudstaffer{
    constructor(username:string, email:string, fullname:string){
        super(username,email,fullname)
    }

    employeeDetails() :string {
        return`Hello I am ${this.username} and an manager my name is ${this.fullname} how can I help you?`
    }

}

let alvin = new Manager("AlvinS", "AlvinS@cloudstaff.com", "Alvin Salenga")

let AlvinS = alvin.employeeDetails();

let patrick = new Cloudstaffer("PatrickPer", "patrickper@cloudstaff.com","Patrick John C. Perez");

let Francis = new Cloudstaffer("FrancisPer", "francisper@cloudstaff.com","Francis Joshua C. Perez");

let francper = Francis.employeeDetails();

let patrickper = patrick.employeeDetails();

Francis.empEmail = "francisjoshperez203@gmail.com"

Cloudstaffer.getEmployeeCount();



console.log(Cloudstaffer.getEmployeeCount());
