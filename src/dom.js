import { deleteToDo, addToDo, addProject, editToDo, deleteProject, findProject, toggleToDo} from "./app.js";

function renderToDo(todo, project) {
    const todoElement = document.createElement("div");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;

    checkbox.addEventListener("change", () => {
        toggleToDo(todo);
    });

    const todoText = document.createElement("span");
    todoText.textContent =
        `${todo.title} | ${todo.dueDate} | ${todo.priority}`;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Eliminar";

    deleteButton.addEventListener("click", () => {
        deleteToDo(project, todo);
        todoElement.remove();
    });

    const details = document.createElement("div");
    details.style.display = "none";

    const titleInput = document.createElement("input");
    titleInput.value = todo.title;

    const descriptionInput = document.createElement("input");
    descriptionInput.value = todo.description;

    const dateInput = document.createElement("input");
    dateInput.type = "date";
    dateInput.value = todo.dueDate;

    const priorityInput = document.createElement("select");

    const priorities = ["low", "medium", "high"];

    priorities.forEach(priority => {
        const option = document.createElement("option");

        option.value = priority;
        option.textContent = priority;

        if (priority === todo.priority) {
            option.selected = true;
        }

        priorityInput.appendChild(option);
    });

    const saveButton = document.createElement("button");
    saveButton.textContent = "Guardar";

    saveButton.addEventListener("click", () => {
        editToDo(
            project,
            todo,
            titleInput.value,
            descriptionInput.value,
            dateInput.value,
            priorityInput.value
        );

        todoText.textContent =
            `${todo.title} | ${todo.dueDate} | ${todo.priority}`;

        details.style.display = "none";
    });

    details.appendChild(titleInput);
    details.appendChild(descriptionInput);
    details.appendChild(dateInput);
    details.appendChild(priorityInput);
    details.appendChild(saveButton);

    todoText.addEventListener("click", () => {
        if (details.style.display === "none") {
            details.style.display = "block";
        } else {
            details.style.display = "none";
        }
    });

    todoElement.appendChild(checkbox);
    todoElement.appendChild(todoText);
    todoElement.appendChild(deleteButton);
    todoElement.appendChild(details);

    return todoElement;
}

function renderProject(project, projectSelect) {
    const projectElement = document.createElement("div");

    projectElement.dataset.project = project.name;

    const projectTitle = document.createElement("h2");
    projectTitle.textContent = project.name;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Eliminar Project";

    deleteButton.addEventListener("click", () => {
        deleteProject(project);
        projectElement.remove();

        const option = [...projectSelect.options].find(
            option => option.value === project.name
        );

        if (option) {
            option.remove();
        }
    });

    projectElement.appendChild(projectTitle);
    projectElement.appendChild(deleteButton);

    project.todos.forEach(todo => {
        const todoElement = renderToDo(todo, project);

        projectElement.appendChild(todoElement);
    });

    return projectElement;
}

function renderProjects(projects, container, projectSelect) {
    projects.forEach(project => {
        const projectElement = renderProject(project, projectSelect);

        container.appendChild(projectElement);

    });
}

function createToDoForm(projects, container) {
    const form = document.createElement("form");

    const titleInput = document.createElement("input");
    titleInput.placeholder = "Título";

    const descriptionInput = document.createElement("input");
    descriptionInput.placeholder = "Descripción";

    const projectSelect = document.createElement("select");

    projects.forEach(project => {
        const option = document.createElement("option");

        option.value = project.name;
        option.textContent = project.name;

        projectSelect.appendChild(option);
    });

    const dateInput = document.createElement("input");
    dateInput.type = "date";

    const priorityInput = document.createElement("select");

    const priorities = ["low", "medium", "high"];

    priorities.forEach(priority => {
        const option = document.createElement("option");

        option.value = priority;
        option.textContent = priority;

        priorityInput.appendChild(option);
    });

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Crear ToDo";

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!titleInput.value.trim()) {
            return;
        }

        const project = findProject(projectSelect.value);

        if (!project) {
            return;
        }

        const todo = addToDo(
            project,
            titleInput.value,
            descriptionInput.value,
            dateInput.value,
            priorityInput.value
        );

        const todoElement = renderToDo(todo, project);

        const projectElement = container.querySelector(
            `[data-project="${project.name}"]`
        );

        projectElement.appendChild(todoElement);
    });

    form.appendChild(titleInput);
    form.appendChild(descriptionInput);
    form.appendChild(projectSelect);
    form.appendChild(dateInput);
    form.appendChild(priorityInput);
    form.appendChild(submitButton);

    container.appendChild(form);

    return projectSelect;
}

function createProjectForm(container, projectSelect) {
    const form = document.createElement("form");

    const nameInput = document.createElement("input");
    nameInput.placeholder = "Nombre del Project";

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Crear Project";

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!nameInput.value.trim()) {
            return;
        }

        const project = addProject(nameInput.value);

        const projectElement = renderProject(project, projectSelect);

        container.appendChild(projectElement);

        const option = document.createElement("option");

        option.value = project.name;
        option.textContent = project.name;

        projectSelect.appendChild(option);
    });

    form.appendChild(nameInput);
    form.appendChild(submitButton);

    container.appendChild(form);

}

export {
    renderProject,
    renderProjects,
    createToDoForm,
    createProjectForm
};