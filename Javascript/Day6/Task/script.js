let input = document.getElementById("task");
let addBtn = document.getElementById("add");
let editBtn = document.getElementById("edit");
let deleteBtn = document.getElementById("delete");
let playBtn = document.getElementById("play");

let div = document.getElementById("list");

// ADD
addBtn.addEventListener("click", () => {
    if (input.value === "") {
        alert("Enter a task");
    } else {
        let p = document.createElement("p");
        p.innerText = input.value;

        // select only one task
        p.addEventListener("click", () => {
            let all = document.querySelectorAll("p");

            all.forEach((item) => {
                item.classList.remove("selected");
            });

            p.classList.add("selected");
        });

        div.appendChild(p);
        input.value = "";
    }
});

// EDIT
editBtn.addEventListener("click", () => {
    let selected = document.querySelector(".selected");

    if (selected == null) {
        alert("Select a task");
    } else {
        let newText = prompt("Edit task:");

        if (newText !== null && newText !== "") {
            selected.innerText = newText;
        }
    }
});

// DELETE
deleteBtn.addEventListener("click", () => {
    let selected = document.querySelector(".selected");

    if (selected == null) {
        alert("Select a task");
    } else {
        selected.remove();
    }
});

// PLAY
playBtn.addEventListener("click", () => {
    alert(div.innerText);
});