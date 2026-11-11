let score = false

let valueinNumber = Number(score)
console.log(typeof valueinNumber) // "number"
console.log(valueinNumber) 

//"33" => 33
//"33abc" => NaN
//true => 1
//false => 0

let isloggedIn = 1
let booleanValue = Boolean(isloggedIn)
console.log(typeof booleanValue) // "boolean"
console.log(booleanValue)

// 1 => true
// 0 => false
// "hello" => true
// "" => false
// null => false
// undefined => false
// NaN => false
// [] => true
// {} => true
// "false" => true

console.log(Boolean("0"));

let marks = 90
marks > 90 ? console.log("A grade") : console.log("B grade")