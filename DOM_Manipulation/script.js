let abcd = document.getElementById("abcd")
console.log(abcd.innerText)

let info = document.getElementsByClassName("info")
console.log(info)
console.log(info[0].innerText);
console.log(info[1].innerText);
console.log(info[2].innerText);
//changing all elements
let result = document.getElementsByClassName("info");
for (let i = 0; i < result.length; i++) {
    result[i].style.color = "red";
}

//query selector
let result1 = document.querySelector(".info1")
console.log(result1.innerText) // gives first html element

let result2 = document.querySelectorAll(".info1");
result2.forEach((item) => {
    console.log(item.innerText);
});

let result3 = document.querySelectorAll(".info2");
console.log(result3[0].innerText);

let result4 = document.getElementById("box");
result4.textContent = "Welcome to JavaScript";

let result5 = document.getElementById("box1");
console.log(result5.textContent)
console.log(result5.innerText)
console.log(result5.innerHTML)

let input = document.getElementById("username")
let results = document.getElementById("results")
function getData(){
    results.innerText = input.getAttribute("placeholder")
}
function setData(){
    input.innerText = input.setAttribute("placeholder","Enter your email")
    results.innerText = "placeholder Updated !"
}
function removeData(){
    input.innerText = input.removeAttribute("placeholder")
    results.innerText="placeholder removed"
}

let boxes = document.getElementById("boxes");
// Create and append
function addSkill() {
    let p = document.createElement("p");
    p.innerText = "JavaScript";
    boxes.appendChild(p);
}
// Create and prepend
function addFirst() {
    let p = document.createElement("p");
    p.innerText = "React";
    boxes.prepend(p);
}
// Remove child
function removeSkill() {
    if (boxes.lastElementChild) {
        boxes.removeChild(boxes.lastElementChild);
    }
}