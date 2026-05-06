function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") return;

    let li = document.createElement("li");
    li.innerHTML = `${taskText} <span class="delete" onclick="deleteTask(this)">X</span>`;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

function deleteTask(element) {
    element.parentElement.remove();
}
