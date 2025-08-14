// Week three of the JavaScript course
// function statement
 //function functionname(parameters){
    //code to be executed
 //}
// function greet(name) {
//     return "Hello, " + name + "!";
// } hoisted  - can be called before declaration
/* parameters vs. arguments
   - parameters are the variables in the function definition optional
   - arguments are the actual values passed to the function

   recursion
   - a function that calls itself
   - must have a base case to stop calling itself

   without recursion
   */
// function factorial(n) {
//     let result = 1;
//     while (n > 1) {
//         result *= n;
//         n--
//     };
//     return result;
// } console.log(factorial(6)); // 720

// with recursion
// function factorial(n) {
//     return n >1 ? n * factorial(n-1) :1
//         return 1; // base case
//     }
// console.log(factorial(6)); // 720 LIFO (last in first out) stack 
// // recursive ladder 

// let totalSteps = 5; 
// let currentStep = 1;
// let currentLine= "";
 
// function ladder(n, step, line){
//     if (step > n) return;
//     line+= "#";
//     console.log(line);
//     ladder(n, step + 1, line);
     
    
// }
// ladder(totalSteps, currentStep, currentLine); 
// function expression
/* a function that is in a variable are not hoisted

/* Right aligned ladder using recursion
// Exercise 3: Build a right-aligned ladder using recursion.

function ladder(n, step, line) {
    if (step > n) return;
    let spaces = "";
    let spaceCount = n - step;
    while (spaceCount > 0) {
        spaces += " ";
        spaceCount--;
    }
    line += "#";
    console.log(spaces, line);
    ladder(n, step +1, line)
}

ladder(4, 1, "");
*/



// let myAdd = function (a, b){
//     return a + b;
// }
// console.log(myAdd(5, 3)); // 8

/* callbacks (helper functions) --> functions that are passed as arguments to other functions
such as 
     syncronous Callback --> instructions that are executed in order of which they are placed 

     asyncronous Callback --> instructions that are executed after the main code has finished running
          setTimeout, setInterval, event listeners take a callback function
          call back is excecuted after specified time
          setInterval is used to execute a function repeatedly at specified intervals
     */
// let inner = function (){
//     console.log("inner 1")

// };
// let outer = function (fn) {
// console.log("outer 1");
//     fn();
//     console.log("outer 2");
// };
  
// outer(inner);


// function greetUser(name, callback) {
//     console.log("Hello, " + name + "!");
//     callback();
// }
// function showWelcome() {
//     console.log("Welcome to the JavaScript course!");
// }
// greetUser("Jake", showWelcome);

// function sayHello() {
//     console.log("Hello, World!");
// };
// // setTimeout(sayHello, 2000); // executes after 2 seconds

// setTimeout(sayHello, 2000);
// setTimeout(function() {
//     console.log("Hello, World!");
// }, 2000); // executes after 2 seconds

// function showTime() {
//     console.log("Current time is: " + new Date().toLocaleTimeString());

// }; let stopinterval = setInterval(showTime, 1000); // executes every second

// setTimeout(function() { clearInterval(stopinterval); 
//     console.log("Stopped showing time after 5 seconds.");
//  }, 5000); // stops after 5 seconds
// function startRepeatingTask() {}
//     console.log("Repeating task started.");
//     let count = 0;
//     let intervalId = setInterval(function() {
//         count++;
//         console.log("Task executed " + count + " times.");
//         if (count === 5) {
//             clearInterval(intervalId);
//             console.log("Repeating task stopped after 5 executions.");
//         }
//     }, 1000); // executes every second
//  setTimeout(function() {
//     console.log("Hello, World!");
//     startRepeatingTask();
// }, 2000); // executes after 2 seconds

//arrow functions (=>)

// let add = function(a, b) {
//       return a + b;
  // }
//   let add = (a, b) => {
//       return a + b;
//   }
// //or 
// let add = (a, b) => a + b; // implicit return
// let print = (a) => console.log(a);

// let numbers = [4, 1, 10, 3];
// numbers.sort(function(a, b) {
//     return a - b; 
// })
// numbers.sort(function(a, b){
//    return b - a;
// })


// let contacts = [{
//     name: "Maxwell Wright",
//     phone: "(0191) 719 6495",
//     email: "Curabitur.egestas.nunc@nonummyac.co.uk"
// }, {
//     name: "Raja Villarreal",
//     phone: "0866 398 2895",
//     email: "posuere.vulputate@sed.com"
// }, {
//     name: "Helen Richards",
//     phone: "0800 1111",
//     email: "libero@convallis.edu"
// }];
 
 
// let action = prompt("Type 'sort' to sort your contacts.")
 
// if(action === "sort"){
 
//     let field = prompt("Sort by: name, phone, or email?  Please type which one you want.");
 
 
//     if(field === "name" || field === "phone" || field === "email"){
 
//         //sort the fields
//         contacts.sort(function(a,b){
//             if(a[field] < b[field]){
//                 return -1;
//             }else if(a[field] > b[field]){
//                 return 1;
//             }else{
//                 return 0;
//             }
//         })
 
//         let message = "Sorted contacts: \n\n";
 
//         for(let i = 0; i < contacts.length; i++){
//             message += "Name: " + contacts[i].name + "\n\n";
//             message += "Phone: " + contacts[i].phone + "\n\n";
//             message += "Email: " + contacts[i].email + "\n\n";
 
//         };
 
//         alert(message);
 
//     } else {
//         alert("Invaild Field: Enter name, phone, or email.")
//     }
 
// }else {
//     alert("No action selected.")
// };
 


/* list of methods
    .length - returns the number of elements in an array
    .push() - adds one or more elements to the end of an array and returns the
    .indexOf() - returns the first index at which a given element can be found in the array, or -1 if it is not present
    .unshift() - adds one or more elements to the beginning of an array and returns the new length of the array
    .pop() - removes the last element from an array and returns that element
    .shift() - removes the first element from an array and returns that element
    .reverse() - reverses the order of the elements in an array



    object.freeze() - freezes an object, preventing new properties from being added to it, existing properties from being removed, and existing properties from being changed
    object.seal() - seals an object, preventing new properties from being added to it,
    object.assign() - copies the values of all enumerable own properties from one or more source objects to a target object
    */


   //  let bigArray = ["string", 123, true, null, undefined, {key: "value"}, [1, 2, 3],
   //   Symbol("unique")];
   //    console.log(bigArray.length); // 8 - returns the number of elements in the array
   //    console.log(bigArray.push("new element")); // 9 - adds a new element to the end of the array and returns the new length
   //    console.log(bigArray.indexOf(123)); // 1 - returns the index of the first occurrence of the element 123 in the array
   //    console.log(bigArray.unshift("first element")); // 10 - adds a new element to the beginning of the array and returns the new length

   /* methods

   slice() - returns a shallow copy of a portion of an array creating a newe array
   syntax: array.slice(start, end)
   start index inclusive so incledes it whiile the end index is exclusive so it does not include it
   
   array.splice(start, deleteCount, item1, item2, ...) - changes the contents of an array by removing or replacing existing elements and/or adding new elements in place


   forEach() - executes a provided function once for each array element

   reduce() - executes a reducer function (that you provide) on each element of the array, resulting in a single output value
   syntax: array.reduce((accumulator, currentValue) => {}, initialValue)
   accumulator - accumulates the callback's return values; it is the accumulated value previously returned in the last invocation of the callback, or initialValue, if supplied.
   currentValue - the current element being processed in the array

   map() - creates a new array populated with the results of calling a provided function on every element in the calling array
   syntax: array.map((element, index) => logic)
      does not alter the original array, but creates a new one with the results of the function applied to each element
   */
// spliced

   //   let colors = ["red", "green", "blue", "yellow", "purple"];
//    let slicedColors = colors.slice(1, 4); // ["green", "blue", "yellow"]
//    console.log(slicedColors); // ["green", "blue", "yellow"]
//    let splicedColors = colors.splice(2, 1, "orange", "pink"); // removes "blue" and adds "orange" and "pink"
//FOR EACH 

// let num= [1, 2, 3, 4];
// // let doubleNums = [];
// // num.forEach(num => doubleNums.push(num * 2)); // [2, 4, 6, 8, 10]
// // console.log(num); // [1, 2, 3, 4, 5]
// // console.log(doubleNums); // [2, 4, 6, 8,

// // let total= num.reduce((acc,curr)=> acc + curr, 0);
// // console.log(total);
// let words = ["cat", "giraffe", "dog"]
// // let longest = words.reduce((acc, curr) => curr.length> acc.length ? curr : acc)
// // console.log(longest); // "giraffe"

// let doubled =num.map((num) => num * 2); // [2, 4, 6, 8]
// console.log(doubled); // [2, 4, 6, 8]

// let upperCase = words.map((word) => word.toUpperCase());
// console.log(upperCase); // ["CAT", "GIRAFFE", "DOG"]
/*
oop-- object-oriented programming
    - a programming paradigm based on the concept of "objects", which can contain data and code

    1. encapsulation -- bundling of data and methods that operate on that data within one unit, or object.
     restricts access to internal detail 

    2. abstraction shows only the important stuff

      3. inheritance --- reuse code, extend, or modify behavior (code) 


      4. polymorphism --- the ability to present the same interface for different underlying forms (data types).




      class - a blue print for creating objects that share the same structure or property ---> custom functions

      syntax: class ClassName {
            constructor(parameter1, parameter2) {
               this.blueprint1= parameter1;
               this.blueprint2= parameter2;
               };
            method1() {
               // code to be executed
            console.log(`doin somethin with ${this.blueprint1}`);

               }
*/


// class animal{
// constructor(species, size, type, habitat, hooved) {
//    this.species = species;
//    this.size = size; 
//    this.type = type;
//    this.habitat = habitat;
//    this.hooved = hooved;
// }
// identify() {
//    console.log(`This is a ${this.type} that belongs to the ${this.species} species.`);

// }
// sound() {
//    console.log(`The ${this.type} makes a sound.`);
// }
// };
// // creating an instance of the animal class
// const lion = new animal ("Lion", "Large", "Mammal", "Savannah", false);
// const dog = new animal ("Dog", "Medium", "Mammal", "Domestic", false);
// lion.identify();
// dog.identify();

// class Vehicle{
// constructor(make,model){
//  this.make = make;
//  this.model = model; 

// }
// display() {

//    console.log(`Make ${this.make} \nModel ${this.model}`);
// }



// }

// // extend--> our new class will copy parent class properties and methods
// //super() --> calls the parent class constructor

// class Car extends Vehicle {
//    constructor(make, model, doors) {
//       super(make, model); // calls the parent class constructor
//       this.doors = doors;
//    }
//    display() {
//       super.display(); // calls the parent class display method
//       console.log(`This car has ${this.doors} doors.`);
//    }
//    honk(){
//       console.log(`beep,beep`)
//    }
// }
// const myCar = new Car ("Toyota","Tundra", 4)
// myCar.display();
// myCar.honk();


// class User {
// constructor(name,email)
// {
//    this.name=name;
//    this.email = email;
// };
// login(){
//    console.log(`${this.name} has logged in.`)

// }
// logout(){
//    console.log(`${this.name} has logged out.`)
// }


// };

// class Admin extends User{
// login(){
//    console.log(`${this.name} has logged in as a admin`)

// }
// createUser{
//    console.log(`${this.name} has created user: ${name}`)
//    return new User(name,email)
// }
// deleteAccount(name){
//    console.log(`${this.name} deleted account: ${name}`)
// }
// }

// const user1 = new User ("John", "email@email.com")
// const admin1 =new Admin ("Jake", "Email@email.com")
