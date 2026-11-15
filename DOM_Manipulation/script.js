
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

//Adding Todo
let inputs = document.querySelector("#mytodo")
let list = document.querySelector("#todos ul")
function createtodo(){
    let value = inputs.value.trim()

    if(value === ""){
        alert("Please enter a todo")
        return null
    }

    let li = document.createElement("li")
    li.textContent=value

    inputs.value=""
    return li
}
function addtodo(){
    
    let li = createtodo()
    if(li){
        let placeholder = document.querySelector("#placeholder")
    if(placeholder){
        placeholder.remove()
    }
        list.appendChild(li)
    }
}
function removetodo() {
    if(list.lastElementChild){
        list.removeChild(list.lastElementChild)
    }
    if(list.children.length===0){
        let li = document.createElement("li")
        li.textContent="Add todo"
        li.id="placeholder"
        list.appendChild(li)
    }
}

let btn = document.querySelector("#btn");
let remove = document.querySelector("#remove");
function showMessage() {
    alert("Button Clicked!");
}
btn.addEventListener("click", showMessage);
remove.addEventListener("click",function(){
    btn.removeEventListener("click",showMessage)
    alert("click event removed !")
});