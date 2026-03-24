const formE1 = document.querySelector(".todo-form");
const inputE1 = document.querySelector(".todo-input");
const listE1 = document.querySelector(".todo-list");

let listE1FromStorage = JSON.parse(localStorage.getItem("tasks"));
if (listE1FromStorage) {
    listE1FromStorage.forEach(function(task) {
        const li = document.createElement("li");
        li.innerHTML = task.text;
        if (task.checked) {
            li.classList.add("checked");
        }
        listE1.appendChild(li);
    });
}

formE1.addEventListener("submit", function(event) {
    event.preventDefault();
    toDOlist();
});

function toDOlist() {
    const newTask = inputE1.value.trim();
    if (newTask !== "") {
        const li = document.createElement("li");
        li.innerHTML = newTask;
        listE1.appendChild(li);
        inputE1.value = "";
        const checkIcon = document.createElement("div");
        checkIcon.innerHTML = '<i class="fa-solid fa-square-check"></i>';
        li.appendChild(checkIcon);
        const trashIcon = document.createElement("div");
        trashIcon.innerHTML = '<i class="fa-solid fa-trash"></i>';
        li.appendChild(trashIcon);
        checkIcon.addEventListener("click", function() {
            li.classList.toggle("checked");
            updatelist();
        });
        trashIcon.addEventListener("click", function() {
            listE1.removeChild(li);
            updatelist();
        });
        updatelist();
    }

    function updatelist() {
        const tasks = [];
        const items = listE1.querySelectorAll("li");
        items.forEach(item => {
            tasks.push({
                text: item.firstChild.textContent,
                checked: item.classList.contains("checked")
            });
        });
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

}
