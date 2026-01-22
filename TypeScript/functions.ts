function add (num1: number, num2: number, num3?:number):number{
    return num3 ? num3 +  num1 + num2 : num1 + num2;

}



function adddingg(num1:number, num2:number, num3 = 10):number {
    return num1 - num2 - num3; 
}


const email = (firstname:string, secondpart:string, at= "@cloudstaff.com") : string => firstname + secondpart + at;

let cloudstaffEmail: string = email("Francisper", "03");
console.log (cloudstaffEmail);

function addin(num1:number, num2: number, num3 = 10) :number {
	    return num1 + num2 + num3;
      
}

function adding (num1:number, num2:number, ...num3:number[]) :number {
    return num1 + num2 + num3.reduce((a,b) => a + b, 0);
}

let listnums = [3,3,3];


const multiply = (num1: number, num2:number, ...num3:number[]): number => num1 * num2 *num3.reduce ((a,b)=> a*b);

console.log(multiply(1,1,...listnums));
