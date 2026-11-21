async function getUsers() {
    let response = await fetch("https://randomuser.me/api/")
    let data = await response.json()
    let container = document.querySelector("#container")
        container.innerHTML = ""
    data.results.forEach(function(user){

    let card = document.createElement("div")
    card.classList.add("card")

    let img = document.createElement("img")
    img.src = user.picture.large

    let name = document.createElement("h2")
    name.textContent = user.name.first+" "+user.name.last

    let email = document.createElement("p")
    email.textContent = user.email

    let location = document.createElement("p")
    location.textContent = user.location.city + ", " + user.location.country

    card.appendChild(img)
    card.appendChild(name)
    card.appendChild(email)
    card.appendChild(location)

    container.appendChild(card)
    })
}
getUsers()
let btn = document.querySelector("#btn")

btn.addEventListener("click", getUsers)