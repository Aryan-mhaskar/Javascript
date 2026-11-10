//Stack -> It sores primitive data types like numbers, strings, booleans, null, undefined, and symbols. These are stored in a stack memory location. When you assign a primitive value to another variable, it creates a *copy of that value in the new variable*.

let myname = "Aryan"
let anothername = myname
anothername = "Aryan Mhaskar"
console.log(myname) 
console.log(anothername)

//Heap -> It stores non-primitive data types like objects, arrays, and functions. These are stored in a heap memory location. When you assign a non-primitive value to another variable, it creates a *reference to the same object in memory*.

let myobj = {
    name: "Aryan",
    age: 20,
    email: "aryanmhaskar@gmail.com"
}

let anotherobj = myobj
anotherobj.email = "aryan@google.com"
console.log(myobj.email) 
console.log(anotherobj.email)