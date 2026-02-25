const columns = document.querySelectorAll(".column");

columns.forEach(column => {
    const button = column.querySelector("button");
    const input = column.querySelector("input");
    const taskList = column.querySelector(".taskList");

    // Adicionar tarefa
    button.addEventListener("click", () => {
        const text = input.value.trim();
        if (text === "") return;

        const task = createTaskElement(text);
        taskList.appendChild(task);

        input.value = "";
    });

    // Permitir soltar tarefa
    taskList.addEventListener("dragover", e => {
        e.preventDefault();
        const dragging = document.querySelector(".dragging");
        if (dragging) {
            taskList.appendChild(dragging);
        }
    });
});

// Criar elemento da tarefa
function createTaskElement(text) {
    const li = document.createElement("li");
    li.setAttribute("draggable", "true");

    li.innerHTML = `
        <span class="task-text">${text}</span>
        <div class="task-actions">
            <button class="edit-btn">✏</button>
            <button class="delete-btn">🗑</button>
        </div>
    `;

    addDragEvents(li);
    addTaskEvents(li);

    return li;
}

// Eventos de arrastar
function addDragEvents(task) {
    task.addEventListener("dragstart", () => {
        task.classList.add("dragging");
    });

    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
    });
}

// Eventos editar e apagar
function addTaskEvents(task) {
    const editBtn = task.querySelector(".edit-btn");
    const deleteBtn = task.querySelector(".delete-btn");
    const textElement = task.querySelector(".task-text");

    // Apagar
    deleteBtn.addEventListener("click", () => {
        task.remove();
    });

    // Editar
    editBtn.addEventListener("click", () => {
        const currentText = textElement.textContent;
        const newText = prompt("Editar tarefa:", currentText);

        if (newText !== null && newText.trim() !== "") {
            textElement.textContent = newText.trim();
        }
    });
}