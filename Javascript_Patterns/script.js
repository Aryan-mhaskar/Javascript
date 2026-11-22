// Module Pattern
let bank = (function (){
    let balance = 5000;

    function deposit(amount){
        balance+=amount
    }
    function withdraw(amount){
        balance-=amount
    }
    function getbalance(){
        return balance
    }
    return{
        deposit:deposit,
        withdraw:withdraw,
        getbalance:getbalance
    }
})()
bank.deposit(1000)
console.log(bank.getbalance())
bank.withdraw(500)
console.log(bank.getbalance())

//Factory Function Pattern
function CreateProducts(name,price){
    let stock = 10;
    return{
        name,
        price,
        checkStock(){
            console.log(stock)
        },
        buy(qty){
            if(qty<=stock){
                stock-=qty
                console.log(`${qty} pieces booked - ${stock} pieces left`)
            }
            else{
                console.error(`We have ${stock} pieces left`)
            }
        },
        refill(qty){
            stock+=qty
            console.log(`refilled the stock ${stock} piece left`)
        },
    };
}
let iphone = CreateProducts("iphone",70000)
let kitkat = CreateProducts("kitkat",20)
console.log(iphone.buy(3))
console.log(iphone.refill(7))
console.log(iphone.checkStock())

console.log(kitkat.checkStock())
console.log(kitkat.buy(7)) 

