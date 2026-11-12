//Default parameters
function greet(name = 'Guest') {
    console.log(`Hello, ${name}!`);
}

greet(); // Output: Hello, Guest!

//Rest parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num,0);
}
console.log(sum(1, 2, 3)); // Output: 6