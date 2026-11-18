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

//First class function -> defining a function and passing it as an argument to another function
function abcd(val){ //Higher order function
    val()
}
abcd (function(){
    console.log("Hello from the function passed as an argument!");
})

//Higher order function -> a function that takes another function as an argument or returns a function
function multiplyBy(factor) {
    return function(number) {
        return number * factor;
    };
}
console.log(multiplyBy(2)(5)); // Output: 10

function abcd(discount){
    return function(price){
        return price - (price * discount/100);
    }
}
let ten = abcd(10)
let twenty = abcd(20)
console.log(ten(1200)) // Output: 1080
console.log(twenty(1300)) // Output: 1040

function abcde(){
    let a = 12;
    console.log(a)
}
let fnc = abcde()
console.log(fnc)