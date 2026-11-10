const score = 100
console.log(score);

const balance = new Number(1000)
console.log(balance);

console.log(balance.toString());
console.log(balance.toFixed(2));

const hundreds = 100000
console.log(hundreds.toLocaleString('en-IN', { style: 'currency', currency: 'INR' }));

console.log(Math.random());
console.log((Math.random()*10)+1);
console.log((Math.floor(Math.random()*10)+1));

const min = 10
const max = 20
console.log(Math.floor(Math.random() * (max - min + 1)) + min);