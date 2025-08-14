// // let numbers = [50, 10, 40, 30, 20];
// // function compareNumbers(a, b) {
// //      let retVal = 0;
// //      if (a < b) {
// //          retVal = -1;
// //      } else if(a > b) {
// //          retVal = 1;
// //      }
// //      return retVal;
// // }
// // let sorted = numbers.sort(compareNumbers);
// // console.log(sorted); // [10, 20, 30, 40, 50]


// let numbers = [50, 10, 40, 30, 20];
// numbers.sort((a, b) => a - b);
// console.log(numbers);

// Task 1A. Try to modify the above piece of code to make it as short as possible. Suggestions:
// use an anonymous function;
// use an arrow function;
// consider skipping the if statement.



// Task 1B. Then modify the function so that the elements are sorted in descending order, not in ascending order as in the example.


// let numbers = [50, 10, 40, 30, 20];
// numbers.sort((a, b) => b - a);
// console.log(numbers);

// Exercise 2: Write three functions with the names add, sub, and mult, which will take 
// two numerical arguments. The functions are to check if the given arguments are 
// integers (use Number.isInteger). If not, they return NaN, otherwise they return the result
//  of addition, subtraction, or multiplication respectively. The functions are to be 
//  declared using a function statement.


// let add = function(a,b){
//     if (Number.isInteger(a) && Number.isInteger(b)) {
      
//         return NaN;
//     }
//     return a + b;
// }
// console.log(add(10,5))
// let sub = function(a,b){
//     if (Number.isInteger(a) && Number.isInteger(b)) {
      
//         return NaN;
//     }
//     return a - b;
// }
// console.log(sub(10,5))

// let mult = function(a,b){
//     if (Number.isInteger(a) && Number.isInteger(b)) {
      
//         return NaN;
//     }
//     return a * b;
// }
// console.log(mult(10,5))






//  Exercise 3 (Goes with Exercise2): Rewrite the functions from the previous task using an
//   arrow function expression, trying to write them in the shortest possible form

//   let add = (a, b)=> Number.isInteger(a) && Number.isInteger(b) ? a + b : NaN;
// console.log(add(10,5))
// let sub = (a, b) => {
//     return a - b; 
// }
  
// console.log(sub(10,5))

// let mult = function(a,b){
//     if (Number.isInteger(a) && Number.isInteger(b)) {
      
//         return NaN;
//     }
//     return a * b;
// }
// console.log(mult(10,5))
// // short project

let contacts = [{

    name: "Maxwell Wright",

    phone: "(0191) 719 6495",

    email: "Curabitur.egestas.nunc@nonummyac.co.uk"

}, {

    name: "Raja Villarreal",

    phone: "0866 398 2895",

    email: "posuere.vulputate@sed.com"

}, {

    name: "Helen Richards",

    phone: "0800 1111",

    email: "libero@convallis.edu"

}];
let sorting = prompt = "please select a sort action, sort by - name, phone, or email";
console.log("Sorting contacts by: " + sorting);
if (sorting == "name") {
    contacts.sort((a, b) => {
        if (a.name.toLowerCase() < b.name.toLowerCase()) return -1;
        if (a.name.toLowerCase() > b.name.toLowerCase()) return 1;
        if (a.name.toLowerCase() == b.name.toLowerCase()) return 0;
        console.log("Sorting by name");
    });
}
if (sorting == "phone") {
    contacts.sort((a, b) => {
        if (a.phone < b.phone) return -1;
        if (a.phone > b.phone) return 1;
        if (a.phone == b.phone) return 0;
        console.log("Sorting by phone number");

    });
}
if (sorting == "email") {
    contacts.sort((a, b) => {
        if (a.email.toLowerCase() < b.email.toLowerCase()) return -1;
        if (a.email.toLowerCase() > b.email.toLowerCase()) return 1;
        if (a.email.toLowerCase() == b.email.toLowerCase()) return 0;
        console.log("Sorting by email address");
    });
}
 
// Give the user the option to select a sort action from the list. 
// When this option is selected, the user should be able to specify whether they
//  want to sort the contacts by name, phone, or email.
 
// use .toLowerCase()
 
// If a[field] is less than b[field], return -1 → keep a before b
// If a[field] is greater than b[field], return 1 → put b before a
// If they are equal, return 0 → keep their order
// This is the long way to say: “Sort alphabetically (or numerically) in ascending order.”
 