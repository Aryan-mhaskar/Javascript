let student = {
    name: "Aryan",
    age: 22,

    display: function() {
        console.log(this.name);
        console.log(this.age);
    }
};
student.display();

// let btn = document.querySelector("#btn");
// btn.addEventListener("click", function() {
//     console.log(this);
// });

//call()
let person = {
    name:"Aryan"
};
function greet(Age){
    console.log("Hello : "+this.name)
    console.log("Age : "+Age)
}
greet.call(person,22)