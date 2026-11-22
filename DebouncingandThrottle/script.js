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