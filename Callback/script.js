// Callback hell

function profilelekeaao(username,cb){
    console.log("Fetching Profile data...")
    setTimeout(() => {
        cb({_id:121212,username,age:22,email:"Aryan@gmail.com"})
    }, 2000);
}
function posts(id,cb){
    console.log("Fetching all posts...")
    setTimeout(() => {
        cb({_id:id,posts:["Hey","Hello","Good Morning"]})
    }, 2000);
}
function savedposts(id,cb){
    console.log("Fetching Saved posts...")
    setTimeout(() => {
        cb({_id:id,savedposts:[1,34,56,32,45]})
    }, 2000);
}
profilelekeaao("Aryan",function(data){
    console.log(data)
    posts(data._id,function(posts){
        console.log(posts)
        savedposts(data._id,function(saved){
            console.log(saved)
        })
    })
})

//Promises
let pr = new Promise(function(res,rej){
    setTimeout(() => {
        rn=Math.floor(Math.random()*10)
        if(rn>5) res(`Resolved with `+rn)
        else rej(`Rejected with `+rn)
    }, 4000);
})
pr.then(function(val){
    console.log(val)
})
.catch(function(val){
    console.log(val)
})