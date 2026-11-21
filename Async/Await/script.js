function orderFood(){
    return new Promise(function(res,rej){
        setTimeout(() => {
            res("Food delivered successfully")
        }, 3000);
    })
}
async function trackOrder() {
    console.log("Order placed")
    let of = await orderFood()
    console.log(of)
}
