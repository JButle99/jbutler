/* conditional statements
    used to perform different actions based on different conditions
    if statement
        syntax: if (condition) { // code to execute if condition is true }

        the conditoin is evaluated, and if it is true, the code block inside the if statement is executed
     if statement have scope
     if false you can use else statement
        syntax: if (condition) { // code to execute if condition is true } else { // code to execute if condition is false }
        the else block is executed if the condition in the if statement is false


 */
// let isUserready = confirm("Are you ready to learn JavaScript?");
// console.log(isUserready); // Output: true or false based on user input
// if (isUserready) {alert("User is reaady")} // local or block scope
// scope
// let counter; //global scope
// {
//     //local or block scope
//     let counter =1; // this counter is different from the global counter
//     console.log(counter); // Output: 1 (local counter)
// };
// let unitprice= 10;
// let pieces = prompt ("How many pieces do you want to buy?",0 );
// if (pieces > 0) {
//     let totalprice = unitprice * pieces;
//     console.log("Total price: $" + totalprice); // Output: Total price: $<calculated value>
// }

// let points = 138;
// let cartvalue = 100;

// let shippingcost = 9.99;
// let userage = 25;
//  if (userage>= 21){
//  if (points >= 500 || cartvalue >= 300) {
//     shippingcost = 0; // Free shipping for points or cart value
//  }};
//  console.log(shippingcost);

// if (condition1); 
// elsse if (condition2);
// else if (condition3);   
// let number = prompt("Enter a number between 1 and 10",0);
// if (number <3){alert("The number is less than 3");
//     else if (number < 6) {alert("The number is less than 6 but greater than or equal to 3");    
//   else if (number < 10) {alert("The number is less than 10 but greater than or equal to 6");
// }
//switch statement ---> evals one conditional expression
// it tries to match the expression with a case
// let day = prompt("Enter a day of the week (1-7):", 1);
// switch (day) {
//     case "1": }
/* syntax: switch (expression) { case first_match: first_match === expression
        // code to execute if first_match
        break;
    case second_match:
        // code to execute if second_match
        break;
    default:
        // code to execute if no matches found
} */
// let door = prompt("Enter a door number (1-3):", 1);
// let win = false;
// switch (door) {
//     case "1":
//         alert("You found a car behind door 1!");
//         win = true;
//         break;
//     case "2":
//         alert("You found a goat behind door 2.");
//         break;
//     case "3":
//         alert("You found a goat behind door 3.");
//         break;
//     default:
//         alert("Invalid door number. Please choose between 1 and 3.");
// }
// if (win) { alert ("Congratulations! You win a car!");
    
// }else { alert ("Sorry, you win a goat. Better luck next time!"); }



// let Number = prompt("Enter a number between 1 and 200");
// if (number <110 && number >90)
// {alert("Bing!")}
// else if (number<90 || number >110) {
//     alert("Miss!");
// }

// let a= 90;
// let b = 110;
// a<number && number<b ? alert("Bing!") : alert("Miss!");
// let number1 = prompt("Enter a number between 1 and 100");
// let math = prompt ("Enter a math operation (+, -, *, /):");
// let number2 = prompt ("Enter another number between 1 and 100");
// let result;
// if ( math === "+") {
//     result = Number(number1) + Number(number2);}
// else if (math === "-") {
//    alert( result = Number(number1) - Number(number2));
// }
// else if (math === "*") {
//    alert( result = Number(number1) * Number(number2));
// } else if (math === "/") {
//    alert( result = Number(number1) / Number(number2));
// }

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

// //3 options 
// // 1st show 1st contact
// // 2nd show last contact
// //3rd and final add new contact via .push()
 
// let option = prompt("Choose an option: 1 for first contact, 2 for last contact, 3 to add a new contact");
// if (option == "1") {
//     alert("First Contact: " + contacts[0].name + ", Phone: " + contacts[0].phone + ", Email: " + contacts[0].email);
// }
// else if (option == "2") {
//     alert("Last Contact:" + contacts[2].name + ", Phone: " + contacts[2].phone + ", Email: " + contacts[2].email)
// }
// else if (option == "3") {
//     let newName = prompt("Enter the name of the new contact:");
//     let newPhone = prompt("Enter the phone number of the new contact:");
//     let newEmail = prompt("Enter the email of the new contact:");
//     contacts.push({
//         name: newName,
//         phone: newPhone,
//         email: newEmail
//     });
//     alert("New contact added: " + newName + ", Phone: " + newPhone + ", Email: " + newEmail);
// } else {
//     alert("Invalid option selected.");
// }   

// loops    
 /*second form of flow control statments
    -loops are repeated a given number of time or until condition met
 while loop 
    allows us to excecute a block of code repeatedly 
    */

    // let n=0 ;
    // while (n<91){
    //     console.log(n);
    //     n+=10; // increment n by 10
    // };
// let isOver = false;
// let counter = 1;
// while (!isOver != true) {
// let continueloop = confirm(`Do you want to continue the loop? (OK for Yes, Cancel for No)`);
// isOver= continueloop === true ? false : true;
// counter +=1;
// }
// while(!isOver){
//     isOver =!confirm(`[${counter ++}]Do you want to continue the loop? (OK for Yes, Cancel for No)`)
    
// }
//do while loop
// a do while loop is executed at least once before the condition is checked
// do{
//     // code to execute at least once
// }while (condition); // condition is checked after the code block is executed

// for loop
/* for loop
    initialization --> ran one time but where we put tracker variable
    condition --> this is ran/ evaluated before each iteration as a boolean expression
    increment/decrement --> this is ran after each iteration causing an increase or decrease 
    ex. for(initializationn; condition; increment/decrement) {
        // code to execute}
    

*/
// for ( let i = 0;i<10;i++){
//     console.log(i);

// };

// let values = [10,30,50,100];
// let sum = 0;
// for (let i=0; i<4; i++){
//     sum += values[i];
// }
// //.length property of an array number of elements in the array
// console.log(values.length); // Output: 4

//for .... of loop  ---> loops through arrays one time
/*
syntax: for (variable of iterable) {
    // code to execute for each element
}

*/
// let values =[10,20,30,50,100];
// let sum =0;
// for (let value of values){
//     sum += value
// }

// let cities = [
//     { name: "New York", population: 18.65e6 },
//     { name: "Cairo", population: 18.82e6 },
//     { name: "Mumbai", population: 19.32e6 },
//     { name: "São Paulo", population: 20.88e6 },
//     { name: "Mexico City", population: 21.34e6 },
//     { name: "Shanghai", population: 23.48e6 },
//     { name: "Delhi", population: 25.87e6 },
//     { name: "Tokyo", population: 37.26e6 }
// ];
 
// //I want to get the cities with a pop > 20e6
 
// //for each city of the array cities
// for(let city of cities){
 
// //if that city has > 20e6
//     if(city.population > 20e6){
// //console.log that city and population
//         console.log(`${city.name} (${city.population})`);
//     };
 
// // };
 
// let user = {
//     name: "calvin",
//     surname: "Hart",
//     age: "50"

// };
// for (let key in user){
// //     console.log(key)
// //     console.log(user.name)
// //     console.log(user[name])
// console.log(`${key} -> ${user[key]}`);
// }



//break/continue
// let i = 0;
// while (true){
//     console.log(i)
//     i++;   
//     if(i>=5){
//         break
//     };
// }
/*
object.keys() --->
object.values() ---> returns an array of a given object's own enumerable string-keyed property values
object.entries()---> returns an array of a given object's own enumerable string-keyed property [key, value] pairs
object.freeze()---> makes immutable but allow nested info
object.assign()---> copies values of all enumerable own properties from one or more source objects to a target object usewful for merging objects
object.seal()---> prevents adding or removing properties but allows modification of existing properties
*/
// let person  = {
//     name: "Jake",
//     age: "25",
//     city: "San Antonio"
// };
// console.log(Object.entries(person));
// const obj1 = { a: 1 };
// const obj2 = { b: 2 };
// Object.assign(obj1, obj2);
// console.log(obj1); // Output: { a: 1, b: 2 }
// console.log(combinedObject); // Output: { a: 1, b: 2, c: 3 }

// function --> a seperated block of code that can be called to perform a specific task has to be called
/*
function statement ---> starts with function keyword
    syntax: function functionName(parameters) {
        // code to execute
    }
    functionName(); // calling the function
    parameters are optional
    can return a value using the return keyword


*/
// add ();
// function add(){
// console.log(1+1)

// };


// let temperatures;
// let sum;
// let meanTemp;
// temperatures = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16];
// sum = 0;
// for (let i = 0; i < temperatures.length; i++) {
//      sum += temperatures[i];
// }
// meanTemp = sum / temperatures.length;
 
//vs ---
// let temperature;
// let sum;
// let meanTemp;
// function getmeanTemp(){
// sum=0
// for (let i = 0; i < temperature.length; i++) {
//     sum += temperature[i];

// }
// meanTemp = sum / temperature.length;

// }
//  temperature = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16];
// getmeanTemp()
// console.log(meanTemp)
//  temperature = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
// getmeanTemp()
// console.log(meanTemp)
// let temperatures;
 
 
 
// function getMeanTemp(){
   
//     let sum = 0;
//     for(let i = 0; i < temperatures.length; i++){
//         sum += temperatures[i];
 
//     }
//     let meanTemp = sum / temperatures.length;
 
//     return meanTemp;
 
// };
 
 
 
 
// temperatures = [17, 16, 14, 12, 10, 10, 10, 11, 13, 14, 15, 17, 22, 27, 29, 29, 27, 26, 24, 21, 19, 18, 17, 16];
// let avgTemp1 = getMeanTemp();
// console.log(avgTemp1);
 
// temperatures = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16];
// let avgTemp2 = getMeanTemp();
// console.log(avgTemp2);
 
// let yearlyTemp = [];
// yearlyTemp.push(avgTemp1,avgTemp2);
 
// console.log(yearlyTemp);
 
// let yearlyMean = getMeanTemp()
 
 
 
 
//return statement
//stops the function at the its called
// function showMsg(){
//     console.log("message1");
//     return;
//     console.log("Message2")
// };
// showMsg();
// stops the function at the line its called and returns what on that line
// function getTrue(){
 
//     return true;
// };
 
// let test = getTrue();//whatever getTrue returns is saved in the test variable
// console.log(test);
 
 //parameters--> optional inputs to a function
 // variable thaat belong to variable

//  function add (first, second){
//     return first + second;

//  }
//given two numbers, return their sum
// let result = add(5, 7);

// temperature = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16];
// function getElement(element,index){
//     return element[index];
// };
// let temp = getElement(temperature,5);
// let names = [ "alice", "bob", "eve", "John"];
// function getElement(array,indexNumber)
// {
//     return array[indexNumber];
// }
// let name = getElement(names, 2);
// console.log(name); // Output: eve
console.log("5" + 2);