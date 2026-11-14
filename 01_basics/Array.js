let arr = [1, 2, 3, 4, 5];
arr.push(6); // Adds 6 to the end of the array
console.log(arr); // Output: [1, 2, 3, 4, 5, 6]

arr.pop(); // Removes the last element (6) from the array
console.log(arr); // Output: [1, 2, 3, 4, 5]

arr.shift(); // Removes the first element (1) from the array
console.log(arr); // Output: [2, 3, 4, 5]

arr.unshift(0); // Adds 0 to the beginning of the array
console.log(arr); // Output: [0, 2, 3, 4, 5]

arr.splice(2, 1,6); // Removes 1 element at index 2 (the number 3)
console.log(arr); // Output: [0, 2, 4, 5]

arr.slice(1, 3); // Creates a new array with elements from index 1 to 2 (not including index 3)
console.log(arr.slice(1, 3)); // Output: [2, 4]

arr.indexOf(4); // Returns the index of the first occurrence of 4
console.log(arr.indexOf(4)); // Output: 2

arr.reverse(); // Reverses the order of the elements in the array
console.log(arr); // Output: [5, 4, 2, 0]

let arr2 = [29,74,58,95,38];
let asc = arr2.sort((a,b)=>a-b); // Sorts the array in ascending order
console.log(asc); // Output: [29, 38, 58, 74, 95]

//forEach method -> executes a provided function once for each array element
arr2.forEach((element) => {
    console.log(element+5); // Output: 34, 79, 63, 100, 43
});
console.log(arr2); // Output: [29, 74, 58, 95, 38] (original array remains unchanged)

//map method -> creates a new array with the results of calling a provided function on every element in the calling array
//Jab bhi apko aisa case dikh jaye jaha par ek array se naya array banega and wo naya array kuch values ko rakhega aur kuch values ko change karega to aapko map method use karna chahiye
let prices = [100, 200, 300];
let taxed = prices.map(p => p * 1.18);
console.log(taxed); // Output: [118, 236, 354]
console.log(prices); // Output: [100, 200, 300] (original array remains unchanged)

//filter method -> returns only true values from the array based on a provided function
const users = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 },
    { name: 'Charlie', age: 35 }
];
const activeusers = users.filter((user)=>{
    return user.age > 30;
}).map((user)=>{
    return user.name
})
console.log(activeusers); // Output: ['Charlie'] (array of names of users older than 30)

const cart = [
  { name: 'Laptop', price: 1000, inStock: true },
  { name: 'Mouse', price: 50, inStock: true },
  { name: 'Keyboard', price: 100, inStock: false },
  { name: 'Monitor', price: 300, inStock: true }
];
const instocks = cart.filter((cart)=>{
    return cart.inStock
});
console.log(instocks); // Output: [{ name: 'Laptop', price: 1000, inStock: true }, { name: 'Mouse', price: 50, inStock: true }, { name: 'Monitor', price: 300, inStock: true }] (array of in-stock items)
const discounted = instocks.map((cart)=>{
    return cart.price*0.9
})
console.log(discounted); // Output: [900, 45, 270] (array of discounted prices for in-stock items)
const total = discounted.reduce((acc,result)=>{
    return acc + result
},0)
console.log(total); // Output: 1215 (total of discounted prices for in-stock items)

const exams = [
  { student: 'Aarav', subject: 'Math', score: 85 },
  { student: 'Priya', subject: 'Science', score: 52 },
  { student: 'Rohan', subject: 'Math', score: 74 },
  { student: 'Neha', subject: 'Science', score: 91 },
  { student: 'Vikram', subject: 'English', score: 65 },
  { student: 'Ananya', subject: 'Math', score: 45 }
];
const average = exams.filter((exam)=>{
    return exam.score >= 60
})
console.log(average)
const subjects = average.map((exam)=>{
    return exam.subject
})
console.log(subjects)
const totalSubjects = subjects.reduce((acc,subjects)=>{
    acc[subjects] = (acc[subjects] || 0)+1
    return acc
},{})
console.log(totalSubjects)

//find
const selectrole = [
  { id: 101, name: 'Aarav', role: 'User' },
  { id: 102, name: 'Priya', role: 'Admin' },
  { id: 103, name: 'Rohan', role: 'Admin' }
];
const firstrole = selectrole.find((user)=>{
    return user.role === "Admin"
})
console.log(firstrole) // Output: { id: 102, name: 'Priya', role: 'Admin' } (first user with role 'Admin')


//some
const cartes = [
  { name: 'Book', price: 300, fragile: false },
  { name: 'Glass Vase', price: 800, fragile: true },
  { name: 'Pen', price: 50, fragile: false }
];
const hasFragileItems = cartes.some((item)=>{
    return item.fragile
})
console.log(hasFragileItems) // Output: true (at least one item is fragile)

//every
const allFragile = cartes.every((item)=>{
    return item.fragile
})
console.log(allFragile) // Output: false (not all items are fragile)

//Destructuring
const apiResponse = {
  status: 200,
  users: [
    { name: ['Aarav'], skills: ['JavaScript', 'React'] },
    { name: ['Neha'], skills: ['Python', 'SQL'] }
  ]
};
const {
    users: [
    {name:[first], skills:[,second]},
]} = apiResponse
console.log(first)
console.log(second)

//spread
const fruits = ['Apple', 'Banana'];
const veggies = ['Carrot', 'Spinach'];
// Combine arrays into a brand-new array
const food = [...fruits, ...veggies, 'Mango'];
console.log(food); // Output: ['Apple', 'Banana', 'Carrot', 'Spinach', 'Mango']

//Rest
function greetTeam(captain, ...members) {
  console.log(`Captain: ${captain}`);
  console.log(`Team: ${members}`);
}
greetTeam('Aarav', 'Priya', 'Rohan', 'Neha');
// Captain: Aarav
// Team: ['Priya', 'Rohan', 'Neha']

let employees = [
    { name: "A", salary: 20000 },
    { name: "B", salary: 30000 },
    { name: "C", salary: 40000 }
];
const salaries = employees.map((item)=>{
    return item.salary
})
console.log(salaries)
const totalsalary = salaries.reduce((total,result)=>{
    return total+result
})
console.log(totalsalary)