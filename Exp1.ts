// BASIC CLASS AND OBJECT

import { METHODS } from "node:http";

class SimplePerson {
    name: string | undefined;
}
const personObj = new 
SimplePerson();
personObj.name ="Jane";
console.log("Basic class Output:", personObj);

//INHERITANCE 

class Vehicle{
    honk(): void {
        console.log("This is a car");
    }
}
let myCar = new Car();
myCar.honk();
method 
myCar.display();