let btn = document.querySelector("#btn")

btn.addEventListener("click",async ()=>{
    const calculator = await import("./add.js")
    calculator.addition(10,20)
})