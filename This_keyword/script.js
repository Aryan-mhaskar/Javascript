let username = document.querySelector("#username")
let role = document.querySelector("#role")
let bio = document.querySelector("#bio")
let photo = document.querySelector("#photo")
let form = document.querySelector("#employeeForm")
let employees = document.querySelector("#employees");

let usermanager = {
    users: [],
    adduser: function () {
        this.users.push({
            username: username.value,
            role: role.value,
            bio: bio.value,
            photo: photo.files[0]
        });
        form.reset()
        this.renderUi()
    },
    removeuser: function (index) {
        this.users.splice(index, 1);
        this.renderUi();
    },
    init: function () {
        form.addEventListener("submit", this.submitForm.bind(this))
    },
    submitForm: function (e) {
        e.preventDefault()
        this.adduser()
    },
    renderUi: function () {

        document.querySelector("#employees").innerHTML = ""
        this.users.forEach(function (user,index) {
            let card = document.createElement("div");
            card.classList.add("card");
            let img = document.createElement("img");
            img.src = URL.createObjectURL(user.photo);
            img.alt = "Users Image"
            card.appendChild(img)
            let heading = document.createElement("h2");
            heading.textContent = user.username;
            card.appendChild(heading)
            let roleText = document.createElement("p");
            roleText.textContent = user.role;
            card.appendChild(roleText)
            let bioText = document.createElement("p");
            bioText.textContent = user.bio;
            card.appendChild(bioText)

            let deleteBtn = document.createElement("button");
            deleteBtn.addEventListener("click", function (index) {
                usermanager.removeuser(index);
            }.bind(this, index));
            deleteBtn.textContent = "Delete";
            card.appendChild(deleteBtn);

            employees.appendChild(card)
        })
    }

}
usermanager.init()