// function multiply(a,b){ //standard function declaration
//     return a * b;
// }

// // const multiply = function(a,b){ //function expression
// //     return a * b;
// // }

// const add = function add (a,b){
//     return a +b;
// }

// console.log(name("Alice"))

// function name(name){
//     return this.name1 = name;
// }

// const greet = (name) =>{
//     return "hello" + name;
// }

// const numbers = [1,2,3,4,5];

// const double = numbers.map(n => n*2);

// console.log(double)

// const any = function variable(parameter){ 
//     return parameter + "ako parameter";
// }

// function run(fn){
//     return fn();
// };

// const sayhello = function(fn){
//     return "hello";
// };

// run(sayhello);

// const ho = function(){
//     return "Im learning functions";
// };

// ho()

// const any = (a,b) => a + b; // no curly can skip return and its called implicit return

// const add = (a,b) => { // with curly you need to use return and its called explicit return
//     return a + b;
// }

// const square = x => x * x; // you can skip parentheses if there is only one parameter

// const cube = (x,y) => x * y; // you need parentheses if there are multiple parameters

// const circle = () => 3.14 * 2 * 2; // if their is no parameters used brackets

// const anyfunction = (x,y) =>{ // goodhabit to use curly braces and return statement for more complex functions
//     return x * y;
// }

// const person = {
//     name: "Alice",
//     greet: function(){
//         return this.name;
//     }
// }

// greet();

// function function1(){
//     return this.function1 = "This is function 1";
// }

// const mix = function() {
//     return "hello" ;
// };

// const arrow = () => {
//     return "hello";
// }

// object

// let age1 = person.age;
// let age2 = person["age"];
// let age3 = person[x];

// // variable objectname.propertyname

// person.firstname + " is " + person.age; //dot notation

// person["firstname"] + " is " + person["age"]; //bracket notation

// let n1 = "firstname";
// let n2 = "lastname";

// let name = person[n2] + " " + person[n2]

const person = {
  firstname: "John",
  lastname: "Doe",
  age: 50,
};

delete person.age; // delete property

console.log(person)

const person1 = {
    firstname: "John",
    lastname: "Doe"
};

let result = ("firstname" in person1) //check the property if exists

console.log(result)

myObj = { //nested object
    name: "John",
    age: 30,
    myCars:{
        car1:"ford",
        car2:"BMW",
        car3:"Fiat",
    }
}

console.log(myObj.myCars.car2) // dot notation calling

const persona = {
    firstname: "tek",
    lastname: "tok",
    age: 2026,
    fullname: function (){
        return this.firstname + " " + this.lastname; // object method
    }
};

const tao = {
    firstname: "john",
    lastname: "Doe",
    id: 5566,
    getId: function () { // this keyword
        return this.id;
    }
};

let number = tao.getId();

const human = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  fullName: function() {
    return this.firstName + " " + this.lastName;
  }
};

name = human.fullName(); //use paranthese if you what tp call the property

// end adding method to an object