// Debouncing
let input = document.querySelector("#inp")

function debounce(fnc,delay){
    let timer;
    return function(){
        clearTimeout(timer)
        timer = setTimeout(() => {
            fnc()
        }, delay);
    }
}
input.addEventListener("input",debounce(function(){
    console.log("Searching for : ",input.value)
},500)
);

// Throttling
let btn = document.querySelector("#btn")

function throttling(fnc,interval){
    let timer = 0
    return function(args){
        let now = Date.now()
        if(now-timer>=interval){
            timer=now
            fnc(args)
        }
    }
}
btn.addEventListener("click",throttling(function(){
    console.log("Button Clicked")
},2000)
)