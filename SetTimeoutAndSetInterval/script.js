let st = document.querySelector("#start")
let sp = document.querySelector("#stop")
let rs = document.querySelector("#reset")
let ct = document.querySelector("#count")
let count = 0
let timer=null
st.addEventListener("click",function(dets){
    if(timer===null){
        timer=setInterval(function(){
            count++;
            ct.textContent=count
        },1000)
    }
})

sp.addEventListener("click",function(dets){
    clearInterval(timer)
})
rs.addEventListener("click",function(dets){
    clearInterval(timer)
    timer=null
    count=0
    ct.textContent=count
})