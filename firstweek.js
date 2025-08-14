// let myname;
// const newname;
// let age;
// const address;

// data types 
/* 
2 main cats-
     primitive/non-primitive    
     Primitive- immutable- (can not change)
        BOOLEAN- LOGICAL DATA TYPE can only be true or false ex: let isadult = true;
        NUMBER- can be integer or float ex: let age = 25; let price = 19.99;
        BIGINT- large number that has an n at the end 
        STRING- sequence of characters ex: let name = "John Doe"
                used for text, links, userinput, etc.;
        SYMBOL- unique identifier/ unique key for object properties
        UNDEFIENED- is a variable that has been declared but not assigned a value
        NULL- is a variable that has been declared and assigned a value of null

    Non-primitive- mutable- (can change)
        Array- list of values that have a unique index to access them
          let myarray = [1, "name", null, even other arrays];
        Object- collection of key-value pairs or a record that has a collection of fields(properties)
              let myobj = {};
        
*/
// let myarray = [1, "name", null, true, 3.14, undefined];
// let myobj = {
//     name: "jake",
//     age: 25,
//     isstudent: true,
//     email: "gmail@gmail.com"

// };
// console.log(myobj.age); // Accessing the age property of the object1

// let isComplete = true;
//  console.log(isComplete); 
// let age = 25;
//  console.log(age);
// BigInt = 1234n 
//  console.log(BigInt);
// String = "Hello, World!";
//  console.log(String);
// Symbol = "my Name"; 
// console.log(Symbol);
// Undefined = undefined; 
// console.log(Undefined);
// Null = null; 
// console.log(Null);

//
/* let myobj1 = {
    name: "",
    age: ,
    isstudent: ,
    email: ""
}; 
console.log(myobj1); */


/* string interpolation 
a way to create a dynamic string such as embed variables or expressions within a string*/
// let name = "John";
// let lastname = "Doe";
// /* let sentence = `My name is ${name} ${lastname}, you killed my father prepare to die.`;
// console.log(sentence); // Output: My name is John Doe, you killed my father prepare to die.*/

// let sentence2 = `${String} ${Symbol} is ${name} ${lastname}, and I am ${age} years old.`;
// console.log(sentence2); 

/* operators
    assignment operator- = ex, let year = 2025
    arthimetic operators- 
        + addition 
        - subtraction
        * multiplication
        / division
        % modulus (remainder)
        ** exponentiation (power)

    unary operators-
        (+, -) 
        + unary plus (converts to number)
        - unary minus (converts to negative number)
        operators that operate on a single operand
    urary increment and decrement operators-
        ++ increment (adds 1 to the value)
        -- decrement (subtracts 1 from the value)


    compound assignment operators-
        shorthand of arthimetic operators and assignment operator
        += addition assignment
        -= subtraction assignment
        *= multiplication assignment
        /= division assignment
        %= modulus assignment
        **= exponentiation assignment

------------------
logical operators-
    works with boolean values
    conjunction ------> && logical AND (true if both operands are true) 
    alternative ------> || logical OR (true if at least one operand is true)
    negation ------> ! logical NOT (inverts the boolean value)
    ex.
    &&
    London is a city AND it is in Great Britain ---> true
    London is a city AND it is in France ---> false
    
*/

// console.log(2+2+2); // Output: 6
// console.log(2+(2+2)); 
// console.log(2*2*2); // Output: 8

// const x = 5
// const y =2
// console.log(x%y)
// let str = `123`;
// console.log(type of str); // Output: string
// let n1 = +str; // converts string to number using unary plus
// console.log(typeof n1); // Output: number
// let n2 = -str; // converts string to negative number using unary minus
// console.log(n2); // Output: negative number
// let n4 = +"abc";
// console.log(n4); // Output: NaN (Not a Number)

// let nn1 = 5;
// let nn2 = 5;
// console.log(nn1);
// console.log(nn1++); // Output: 5 (postfix increment, returns original value) 
// console.log (nn1); // Output: 6 (postfix increment)

// console.log(nn2);
// console.log(+++nn2); // Output: 6 (prefix increment, returns incremented value)

// let x = 0;
// x = x+ 100;
// x += 100; // equivalent to x = x + 100

// console.log(true && true); // Output: true
// console.log(true && false); // Output: false
 
// const a = false
// const b = true
// const c = false
// const d = true

// console.log(a && b &&c || d); // Output: true

// let nr= 0;
// let year = 1970;
// let name = "Alice";
// let empty = "";

// console.log(!nr); // Output: true (0 is falsy
// console.log(!year); // Output: false (1970 is truthy)
// console.log(!name); // Output: false (non-empty string is truthy)
// console.log(!empty); // Output: true (empty string is falsy)

/* falsy values
    0, "", null, undefined, NaN, false, -0, 0n
    all other values are truthy
*/
// while(nr){

// };

/* non-boolean values and logical operators its goithe first or second operand instead of boolean values
    AND will return the first falsy value or the last value if all are truthy
    OR will return the first truthy value or the last value if all are falsy
    */
// console.log(false && 1992);
// console.log(3||5); 
// console.log(0||5);
// console.log(0&&5);
console.log(2 * 3 + 1);      // expected 7  

console.log(2 ** 4);          // expected 16  

console.log(5 / 1);          // expected 5  

console.log(8 ** 2 - 5 ** 2);   // expected 39

 
// fill in the missing operators to get the expected result

// console.log(true || false);  
// console.log(false || !false);  
// console.log(false && false || true);  
// console.log(true || false && false && true);

// fill in the missing operators so that you get the result of true
 

/*
compsrision operators
    are used to check equality or inequality between two values
    ALL COMP OPERATORS ARE BINARY, AND RETURN LOGICAL VALUES(BOOLEAN)

identity operator- strict equality (===)
    checks if two values are equal and of the same type
    ex: 5 === 5; // true
        "5" === 5; // false (different types)
        null === undefined; // false (different types)
equality operator- loose equality (==) 
    checks if two values are equal, but does not check type
nonidentity operator- strict inequality (!==)

inequality operator- loose inequality (!=)
< less than
> greater than
>= greater than or equal to
<= less than or equal to
 
instanceof operator
    checks if an object is an instance of a specific class or constructor function
    ex: let date = new Date();
        console.log(date instanceof Date); // true
        console.log(date instanceof Object); // true
        console.log(date instanceof Array); // false
delete operator
    used to delete a property from an object
    ex: let obj = { name: "Alice", age: 25 };
        delete obj.age; // deletes the age property from the object
        console.log(obj); // Output: { name: "Alice" }
ternary operator (conditional operator)
    a shorthand way to write an if-else statement
    uses three operands: condition, value if true, value if false
    syntax: condition ? valueIfTrue : valueIfFalse
*/

// console.log(10===5); // Output: false
// console.log(10===10); // Output: true
// console.log("10"===10); // Output: false (different types)

// console.log("10"==10); // Output: true (loose equality, type is ignored)
// console.log(null==undefined); // Output: true (loose equality, type is ignored)

//console.log("a"<"b"); // Output: true (lexicographical comparison
// console.log("b"<"a"); // Output: false (lexicographical comparison)
// true? "alice":"bob"; // Output: "alice" (ternary operator, condition is true)
// false? "alice":"bob"; // Output: "bob" (ternary operator, condition is false)

// alert("Hello, World!"); 
// confirm("Continue?");
// let decision = confirm("Continue?");
// console.log(decision); 

//  let name = prompt("Enter your name:");
//  console.log(name); // Output: User input from the prompt dialog
//  name= name ? name : "Guest"; // If name is empty, set it to "Guest"

// let string = prompt ( "Are you excited for the weekend (yes/no)? You have done well making it through another week.")
// console.log(prompt); // Output: User input from the prompt dialog
// if (string == "yes") {
//     alert("Great! Enjoy your weekend!");
// }
// else if (string == "no") {
//     alert("That's okay, you can still make the most of it!");
// }
