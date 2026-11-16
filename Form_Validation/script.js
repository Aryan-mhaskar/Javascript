let form = document.querySelector("#form")
let em = document.querySelector("#email")
let pass = document.querySelector("#password")

form.addEventListener("submit",function(dets){
    dets.preventDefault()
    let isValid = true
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let emailans = emailPattern.test(em.value)
    let passwordans = passwordPattern.test(pass.value)

    if(!emailans){
        document.querySelector("#emailError").textContent="Incorrect email format"  
        isValid=false 
    }
    if(!passwordans){
        document.querySelector("#passwordError").textContent="Incorrect Password format"
        isValid=false
    }
    else{
        document.querySelector("#emailError").style.display="none"
        document.querySelector("#passwordError").style.display="none"
    }
    if(isValid){
        document.querySelector("#result").textContent="Form Submitted"
    }
})