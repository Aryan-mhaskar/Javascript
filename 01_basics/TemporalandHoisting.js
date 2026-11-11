// The temporal dead zone is the period between the creation of a variable and its initialization.

console.log(a); // ReferenceError: Cannot access 'a' before initialization
let a = 10;


//Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their containing scope during the compilation phase.

let b = undefined; // Variable 'b' is hoisted and initialized with undefined
console.log(b); // Output: undefined
b = 12; // Variable 'b' is now assigned the value 12