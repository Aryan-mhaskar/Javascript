class Youtube{
    constructor(){
        this.subscribers=[]
    }
    subscriber(user){
        this.subscribers.push(user)
        user.update(`${user.name} - You have subscribed the channel`)
    }
    unsubscribe(user){
        this.subscribers=this.subscribers.filter((sub)=>{
            return sub!==user
        })
        user.update(`${user.name} - You have unsubscribed the channel`)
    }
    notify(message){
        this.subscribers.forEach((sub)=>{
            sub.update(message)
        })
    }
}

class Users{
    constructor(name){
        this.name=name
    }
    update(data){
        console.log(`${this.name} : ${data}`)
    }
}
let u1 = new Users("Aryan")
let u2 = new Users("Abcd")
let sheriyans = new Youtube()

sheriyans.subscriber(u1)
sheriyans.subscriber(u2)

sheriyans.notify("New Video is live")

sheriyans.unsubscribe(u1)
sheriyans.notify("New JavaScript Video is live")

