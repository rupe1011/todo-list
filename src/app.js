import createProject from "./project.js";
import createToDo from "./todo.js";

const savedProjects = localStorage.getItem("projects");

const projects = savedProjects
    ? JSON.parse(savedProjects)
    : [createProject("General")];



function addProject(name) {
    const project = createProject(name);
    projects.push(project);

    saveProjects();

    return project;
}

function findProject(name) {
    return projects.find(project => project.name === name);
}

function deleteProject(project) {
    const index = projects.indexOf(project);

    if (index !== -1) {
        projects.splice(index, 1);
        saveProjects();
    }
}

function addToDo(project, title, description, dueDate, priority) {
    const todo = createToDo(title, description, dueDate, priority);

    project.todos.push(todo);

    saveProjects();

    return todo;
}

function deleteToDo(project, todo) {
    project.todos = project.todos.filter(item => item !== todo);

    saveProjects();
}

function toggleToDo(todo) {
    todo.completed = !todo.completed;

    saveProjects();
}

function editToDo(project, todo, title, description, dueDate, priority) {
    todo.title = title;
    todo.description = description;
    todo.dueDate = dueDate;
    todo.priority = priority;

    saveProjects();
}



function saveProjects() {
    localStorage.setItem("projects", JSON.stringify(projects));
}



export {
    projects,
    addProject,
    addToDo,
    deleteToDo,
    toggleToDo,
    editToDo,
    findProject,
    deleteProject
};