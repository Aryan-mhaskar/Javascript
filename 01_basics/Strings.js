const name = "Aryan"
const age = 20

// Template literals allow us to embed expressions inside string literals using backticks (`) and ${} syntax. This makes it easier to create strings that include variables or expressions.
console.log(`My name is ${name} and I am ${age} years old.`)

const gamename = "Ches-s"
console.log(gamename[2])
console.log(gamename.__proto__)
console.log(gamename.charAt(2)); //The charAt() method returns the character at a specified index (position) in a string. The index is zero-based, meaning that the first character of the string is at index 0, the second character is at index 1, and so on.

console.log(gamename.indexOf("e")); // The indexOf() method returns the index of the first occurrence of a specified value in a string. If the value is not found, it returns -1.

console.log(gamename.lastIndexOf("e")); // The lastIndexOf() method returns the index of the last occurrence of a specified value in a string. If the value is not found, it returns -1.

console.log(gamename.substring(2, 5)); // The substring() method returns a portion of the string between the specified start and end indices. The start index is inclusive, while the end index is exclusive.

console.log(gamename.slice(-5, 2)); // The slice() method extracts a section of a string and returns it as a new string. It takes two arguments: the start index (inclusive) and the end index (exclusive).