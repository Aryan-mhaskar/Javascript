let inp = document.querySelector("#task")
let pendlbl = document.querySelector("#pendingLabel")
let pendlist = document.querySelector("#pendingList")
let complbl = document.querySelector("#completedLabel")
let completedList = document.querySelector("#completedList")
let empty = document.querySelector("#pendingEmpty")
let add = document.querySelector("#adds");

function Createtasks() {
    let value = inp.value.trim()
    if (value === "") {
        alert("Please Enter a Task")
        return null
    }
    let li = document.createElement("li")
    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";

    // Create task name
    let span = document.createElement("span");
    span.textContent = value;
    span.className = "task-name";

    // Create buttons container
    let actions = document.createElement("div");
    actions.className = "task-actions";

    let edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.className = "edit-btn";

    let remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.className = "delete-btn";

    li.className = "task-item";

    let content = document.createElement("div");
    content.className = "task-content";
    // Checkbox functionality
    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            span.classList.add("completed-task");
            completedList.appendChild(li);
        } else {
            span.classList.remove("completed-task");
            pendlist.appendChild(li);
        }

        updateCounts();
    });

    // Edit functionality
    edit.addEventListener("click", function () {
        let newValue = prompt("Edit your task", span.textContent);

        if (newValue !== null && newValue.trim() !== "") {
            span.textContent = newValue.trim();
        }
    });

    // Delete functionality
    remove.addEventListener("click", function () {
        li.remove();
        updateCounts();
    });

    actions.append(edit, remove);
    li.append(checkbox, span, actions);

    content.appendChild(checkbox);
    content.appendChild(span);

    actions.appendChild(edit);
    actions.appendChild(remove);

    li.appendChild(content);
    li.appendChild(actions);

    return li;
}

function updateCounts(){
    let pending = pendlist.children.length;
    let completed = completedList.children.length;

    document.querySelector("#pendingCount").textContent = pending;
    document.querySelector("#completedCount").textContent = completed;

    document.querySelector("#pendingLabel").textContent = pending + " Tasks";
    document.querySelector("#completedLabel").textContent = completed + " Tasks";

    document.querySelector("#pendingEmpty").style.display =
        pending === 0 ? "block" : "none";

    document.querySelector("#completedEmpty").style.display =
        completed === 0 ? "block" : "none";
}

function addtasks() {
    let li = Createtasks()
    if (li) {
        pendlist.appendChild(li);
        inp.value = "";
        updateCounts()
        if (empty) empty.style.display = "none"
    }
}
add.addEventListener("click", addtasks)
