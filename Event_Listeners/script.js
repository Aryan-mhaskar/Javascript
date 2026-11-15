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

let inp = document.querySelector("#input")
let txt = document.querySelector("#txt")
function create(){
}
inp.addEventListener("input",function(eve){
    if(eve.data !== null){
        txt.textContent=eve.target.value
    }
})

let select = document.querySelector("#course")
let res = document.querySelector("#result")
select.addEventListener("change",function(eve){
    res.textContent=`${eve.target.value} selected`
})

let a = document.querySelector("#dynamo")
window.addEventListener("keydown",function(eve){
    if(eve.key===" "){
        a.textContent="Spc"
    }
    else{
        a.textContent=eve.key
    }
})

let h = document.querySelector("#hide")
let s = document.querySelector("#show")
s.addEventListener("click",function(){
    h.click()
})
h.addEventListener("change",function(eve){
    let file = eve.target.files[0]
    if(file){
        s.textContent=file.name
    }
})

let move = document.querySelector(".box")
window.addEventListener("mousemove",function(eve){
    move.style.top=eve.clientY+"px"
    move.style.left=eve.clientX+"px"
})

let bubb = document.querySelector("#bubble")
bubb.addEventListener("click",function(eve){
    eve.target.classList.toggle("lt")
})

let inpu = document.querySelector("#inpu")
let span = document.querySelector("#sp")
inpu.addEventListener("input",function(){
    let left = 20-inpu.value.length
    span.textContent = left
    if(left<0){
        span.style.color="red"
    }
    else{
        span.style.color="black"
    }
})