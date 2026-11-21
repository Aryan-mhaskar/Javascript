//constructor function
function CreatePencil(name,price,color,company){
    this.name = name;
    this.price = price;
    this.color = color;
    this.company = company;
}
//shared Memory 
CreatePencil.prototype.write = function(text){
    let h1 = document.createElement("h1")
        h1.textContent=text
        h1.style.color=this.color
        document.body.append(h1)
}
let pencil1 = new CreatePencil("Natraj",10,"Red","Natraj")
let pencil2 = new CreatePencil("Apsara",20,"Black","Apsara")

//class
class CreatePen{
    constructor(names,prices,colors,companys){
        this.names=names;
        this.prices=prices;
        this.colors=colors;
        this.companys=companys;
        this.writtenElements = [];
    }
    write(text){
        let h1 = document.createElement("h1")
        h1.textContent=text
        h1.style.color=this.colors
        document.body.appendChild(h1)
        this.writtenElements.push(h1);
    }
    erase() {
    this.writtenElements.forEach((elem) => {
        elem.remove();
    });

    this.writtenElements = [];
}
}
let pen1 = new CreatePen("Fort",10,"Blue","Fort")
let pen2 = new CreatePen("Trimax",50,"Black","Trimax")

//super and extend
class user{
    constructor(name,address,username,email){
        this.name=name;
        this.address=address;
        this.username=username;
        this.email=email;
        this.role="user"
    }
    checkrole(){
        return `you are ${this.role}`
    }
    write(text){
        let h1 = document.createElement("h1")
        h1.textContent=`${this.name} : ${text}`
        h1.dataset.username = this.username;
        document.body.appendChild(h1)
    }
}
class admin extends user{
    constructor(name,address,username,email){
        super(name,address,username,email)
        this.role="admin"
    }
    remove(username){
        document.querySelectorAll("h1").forEach(function(elem){
            if(elem.dataset.username === username)
                elem.remove()
        })
    }
}
let u1 = new user("Aryan","Mumbai","aryan@05","aryan@gmail.com")
let u2 = new user("abcd","Pune","abcd@09","abcd@gmail.com")
let a1 = new admin("admin1","mumbai","admin1@123","admin1@gmail.com")

//Prototype Inheritance
function User(name){
    this.name=name
}
User.prototype.login=function(){
    console.log(`${this.name} logged in`)
}
function Admin(name){
    User.call(this,name)
}
Admin.prototype=Object.create(User.prototype)
Admin.prototype.constructor=Admin
Admin.prototype.deleteuser=function(){
    console.log(`${this.name} deleted a user`)
}
let admin1 = new Admin("Aryan")