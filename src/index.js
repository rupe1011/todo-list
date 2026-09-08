import "./style.css";

import { renderProjects, createToDoForm, createProjectForm } from "./dom.js";

import { projects } from "./app.js";

const content = document.getElementById("content");



const projectSelect = createToDoForm(projects, content);

renderProjects(projects, content, projectSelect);

createProjectForm(content, projectSelect);