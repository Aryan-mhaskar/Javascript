// for loop
// Kaha se jana hai - kaha tak jana hai - kaise jana hai
for (let i = 0; i < 5; i++) {
    console.log(i)
}

// while loop
// Kaha se jana hai - kab rukna hai - kaise jana hai
let i = 1;
while (i <= 5) {
    console.log(i)
    i++
}

let j = 5;
do {
    console.log(j)
    j++
} while (j <= 5)

let count = 0
let num = 12345
while(num>0){
    count++;
    num = Math.floor(num/10)
}
console.log(count) // 5