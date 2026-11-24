let ul = document.querySelector("#ul")
let space = document.createDocumentFragment()
for (let i = 0; i < 1000; i++) {
    const li = document.createElement("li")
    li.textContent=i
    space.appendChild(li)
}
ul.appendChild(space)