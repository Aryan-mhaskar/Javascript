let numbers = [12, 15, 18, 21, 24, 27, 30];
const even = numbers.filter((item)=>{
    return item%2==0
})
console.log(even);

let students = ["Aryan", "Rahul", "Amit", "Rohan"];
const name = students.forEach((val)=>{
    console.log(val)
})
console.log(name)

let numbers2 = [10, 20, 30, -5, 40];
const negative = numbers2.some((item)=>{
    return item<0
})
console.log(negative)

let colors = ["Red", "Blue", "Green", "Yellow"];
const[a,b,c]=colors
console.log(a,b,c)

let student = {
    names: "Aryan",
    age: 21,
    course: "BSc IT"
};
const {names,age}=student
console.log(names,age)

let arr1 = [10, 20, 30, 40];
const arr2=[...arr1]
console.log(arr2);

let students2 = { name: "Aryan", age: 21 };
let course = { subject: "JavaScript", marks: 90 };
const news={...students2,...course}
console.log(news);

let employees = [
    { name: "Rahul", salary: 20000 },
    { name: "Amit", salary: 35000 },
    { name: "Aryan", salary: 40000 },
    { name: "Rohan", salary: 15000 }
];
const above = employees.filter((sal)=>{
    return sal.salary > 25000
})
console.log(above)
const namehigh = above.map((names=>{
    return names.name
}))
console.log(namehigh);
const salhigh = above.map((sal=>{
    return sal.salary
}))
console.log(salhigh);
const total = salhigh.reduce((total,res)=>{
    return total+res
},0)
console.log(total);

let student2 = {
    name: "Aryan",
    age: 21
};
const { name: studentName } = student2;
console.log(studentName);

let numbers3 = [10, 20, 30, 40];
const[p,q,,s]=numbers3
console.log("a = ",p,"b = ",q,"c = ",s);

let obj={
    names:"Aryan",
    age:22
}
let key = "age"
let value = 29
const new2 = {...obj,[key]:value}
console.log(new2);

const addn=(...numbers)=>{
    return numbers.reduce((total, number)=>{
        return total + number
    }, 0)
}
console.log(addn(10, 20, 30, 40));

let student3 = {
    name: "Aryan",
    age: 21,
    address: {
        city: "Mumbai",
        state: "Maharashtra"
    }
};
const locatecity = student3?.address?.city
console.log(locatecity);

let product = {
    name: "Laptop",
    price: 50000,
    brand: "HP"
};
console.log(Object.keys(product))
console.log(Object.values(product))
console.log(Object.entries(product))
let key1 = "name"
let value1 = "Laptop"
console.log({[key1]:value1})
console.log(key1)
let nullish = product?.address??"Address not available"
console.log(nullish);
