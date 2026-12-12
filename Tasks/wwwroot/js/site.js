
const taskInput = document.getElementById("task");
const btnAdd = document.getElementById("btnAdd");
const btnDeleteAll = document.getElementById("btnDeleteAll");
const message = document.getElementById("message");
const list = document.getElementById("list");

if (btnAdd && btnDeleteAll) {

    btnAdd.addEventListener("click", function () {

        const taskText = taskInput.value.trim();

        if (taskText === "") {
            message.textContent = "The field must be filled in";
            return;
        }

        if (taskText.length > 30) {
            message.textContent = "Maximum 30 characters";
            return;
        }

        message.textContent = "";
        taskInput.value = "";

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const span = document.createElement("span");
        span.textContent = taskText;

        const btnUp = document.createElement("button");
        btnUp.textContent = "↑";

        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Delete";

        btnDelete.addEventListener("click", function () {
            li.remove();
        });

        btnUp.addEventListener("click", function () {
            const previous = li.previousElementSibling;

            if (previous) {
                list.insertBefore(li, previous);
            }
        });

        checkbox.addEventListener("change", function () {
            if (checkbox.checked) {
                span.style.textDecoration = "line-through";
            } else {
                span.style.textDecoration = "none";
            }
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(btnUp);
        li.appendChild(btnDelete);

        list.appendChild(li);
    });

    btnDeleteAll.addEventListener("click", function () {
        list.innerHTML = "";
    });
}

