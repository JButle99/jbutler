// // errors and exceptions
// let multiply = (a, b) => a+b;
// let result = multiply (10,20);
// console.log(result);

// // errors without exceptions
// console.log(100/0);
// console.log(100*"abc");

/* basic types of errors
1. Syntax Errors: Mistakes in the code syntax that prevent it from being parsed. such as ill formed, typos, or unclosed () {}
2. Reference Error ---> Occurs when a variable is not defined.
3. Type Error ---> Occurs when a value is not of the expected type. such as const constVar=5 constvar=7
4. Range Error ---> Occurs when a value is not within the expected range.
*/ 

// try catch statement 
// try{
// //code to try
// let a=b

// }catch(error){
//     //code to run if an error occurs
//     console.error("Error occurred in try block line 18:" + error);
// };
// console.log("We handled the error gracefully.");

//using instanceof

// let a= -2
// try {a=b
// }
// catch (error){
//     if(error instanceof ReferenceError){
//         console.error("Reference Error: " + "Reset a to -2");

//     }
//     else{
//         console.log("Other Error: " + error.message);
//     }
// }
// console.log(a);

//finally statement can be w/ or w/out catch
// try{

// console.log(`true||false`);
// // }
// catch{

// }
// finally{
//     //this will always be executed
// }
// let a = 10;
// try {
// a=b;
// }
// catch (err){
//     console.log("Error occurred: " + err.message);
// }
// finally{console.log(a)}

//throw is a way to create custom exceptions
// console.log("Start");
// try{
//     throw 100;
    
// }
// catch (err){
//     console.log("Error occurred: " + err);
// }
// console.log("End");

// function factorial(n){

//     let result= 1;
//     for(; -n > 1; n--){
//         result=result *n;   
//     }
//     return result;
// }
// function factorial(n){
//     if (n>20){
//         throw new RangeError("Input is too large");
//     }
//     let result= 1;
//     for(; n > 1; n--){
//         result=result *n;   
//     }
//     return result;
// }

/*
DOM--- document object model html represented as an object in javascript (tree structure)

Document
 ├── html
      ├── head
      ├── body
           ├── h1#title
           ├── p.description
 
Each HTML tag is a node in the DOM Tree
javascript interacts with the DOM to manipulate HTML elements.
        select elements
        modify elements
        delete elements
        change text, styles, and attributes
        respond to user interactions(clicking, hovering, etc.)


        methods
        - getElementById -> select element by ID ex-> document.getElementById("title")-> return one element
        - getElementsByClassName -> select elements by class name returns an array ex -> document.getElementsByClassName("description")[0] -> returns the first element with the class "description"
        - querySelector -> select the first matching element ex -> document.querySelector(".description") -> returns the first element with the class "description"--> CSS SELECTOR
        - querySelectorAll -> select all matching elements ex -> document.querySelectorAll(".description") -> returns a NodeList of all elements with the class "description"
        - createElement -> create a new element
        - appendChild
        - removeChild
        - setAttribute
        - addEventListener -> attaches an event to an element - ex -> element.addEventListener("click", function)
        - removeEventListener
*/


/* <button id="myButton">Click Me!</button>
<p id="myParagraph">This is a paragraph it will change.</p>
<script>
    document.getElementById("myButton").addEventListener("click", function() {
        document.getElementById("myParagraph").innerText = "Paragraph changed!";
    });
</script>
*/