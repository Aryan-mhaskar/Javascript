"use strict"; // treat all JS code as newer version
//Data types
//1. Primitive data types: number, string, boolean, null, undefined, symbol,bigint
//2. Reference data types: object

console.log(typeof 123) // number
console.log(typeof "Hello") // string
console.log(typeof true) // boolean
console.log(typeof null) // object (this is a known quirk in JavaScript)
console.log(typeof undefined) // undefined
console.log(typeof Symbol("id")) // symbol;

//explain symbol
let obj = {
    name: "John",
    uid: 1 // unique identifier
}
let u1 = Symbol("uid"); // create a unique symbol
obj[u1] = 2;
console.log(obj) 
//Symbol is a unique and immutable primitive value that can be used as a key for object properties. Each time you create a new Symbol, it is guaranteed to be unique, even if it has the same description as another Symbol. This makes Symbols useful for creating unique identifiers for object properties, avoiding name collisions.

let a = 94057890n; // BigInt literal
console.log(typeof a) // bigint

//Reference data types
//1. Object
const person = {
    name: "John Doe",
    age: 30,
    isEmployed: true
};
console.log(person) // object
//2. Array
const numbers = [1, 2, 3, 4, 5];
console.log(numbers) // object

//3. Function
function greet() {
    return "Hello!";
}
console.log(greet) // function

//4. Date
const currentDate = new Date();
console.log(currentDate) // object

//5. RegExp
const pattern = /ab+c/;
console.log(pattern) // object

//6. Map
const map = new Map();
map.set("key1", "value1");
map.set("key2", "value2");
console.log(map) // object

//7. Set
const set = new Set();
set.add(1);
set.add(2);
set.add(3);
console.log(set) // object

//8. WeakMap
const weakMap = new WeakMap();
const obj1 = {};
weakMap.set(obj1, "value1");
console.log(weakMap) // object

//9. WeakSet
const weakSet = new WeakSet();
const obj2 = {};
weakSet.add(obj2);
console.log(weakSet) // object