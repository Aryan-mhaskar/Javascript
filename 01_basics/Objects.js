let obj = {
    name: "Aryan",
    age: 22,
    email: "abc@gmail.com"
}
let aa = "age"
console.log(obj[aa]) 

for (const key in obj) {
    console.log(key, obj[key])
}

console.log(Object.keys(obj)) //converts into array

console.log(Object.entries(obj))

let obj2 = {price:300,...obj}
console.log(obj2)

//Deep Clone
let student = {
    name: "Aryan",
    age: 21,
    address: {
        city: "Mumbai",
        country: "India"
    }
};
let clone = structuredClone(student) //structuredClone(student) creates a deep copy.
clone.name="Mhaskar"
clone.address.city = "Pune"
console.log(student)
console.log(clone)

//Nullish Coalescing
let user = {
    name: "Aryan"
};

let city = user.address?.city ?? "Mumbai";
console.log(city);
console.log(user)

