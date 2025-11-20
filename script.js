// Récupération des éléments du DOM
const taskNameInput = document.getElementById('task-name');
const taskDateInput = document.getElementById('task-date');
const addTaskButton = document.getElementById('add-task');
const todoList = document.getElementById('todo-list');
const doneList = document.getElementById('done-list');
const deletedList = document.getElementById('deleted-list');
const errorMessage = document.getElementById('error-message');

// Tableaux pour stocker les tâches
let tasks = [];
let deletedTasks = [];

// Ajouter une tâche
addTaskButton.addEventListener('click', () => {
    const name = taskNameInput.value.trim();
    const date = taskDateInput.value;

    if (!name) {
        showError("Le nom de la tâche ne peut pas être vide");
        return;
    }
    if (tasks.some(t => t.name === name)) {
        showError("Cette tâche existe déjà");
        return;
    }

    const task = { name, date, completed: false };
    tasks.push(task);
    taskNameInput.value = '';
    taskDateInput.value = '';
    renderTasks();
});

// Afficher un message d'erreur quand aucun texte est saisie 
function showError(msg) {
    errorMessage.textContent = msg;
    setTimeout(() => errorMessage.textContent = '', 3000);
}

// Créer une  tâche
function createTaskElement(task) {
    const li = document.createElement('li');

    const nameSpan = document.createElement('span');
    nameSpan.className = 'task-name';
    nameSpan.textContent = task.name;

    const dateSpan = document.createElement('span');
    dateSpan.className = 'date';
    if (task.date) {
        const today = new Date();
        const taskDate = new Date(task.date);
        dateSpan.textContent = formatDate(taskDate);

        if (taskDate < today.setHours(0,0,0,0)) dateSpan.classList.add('past');
        else if (taskDate.toDateString() === new Date().toDateString()) dateSpan.classList.add('today');
        else dateSpan.classList.add('future');
    }

    li.appendChild(nameSpan);
    li.appendChild(dateSpan);

    // Bouton modifier la tache
    const editButton = document.createElement('button');
    editButton.textContent = 'Modifier';
    editButton.addEventListener('click', () => editTask(task, li));
    li.appendChild(editButton);

    // Bouton terminer et bouton en cours
    const toggleButton = document.createElement('button');
    toggleButton.textContent = task.completed ? 'En cours' : 'Terminé';
    toggleButton.addEventListener('click', () => {
        task.completed = !task.completed;
        renderTasks();
    });
    li.appendChild(toggleButton);

    // Bouton pour supprimer une tachee (déplace la tâche dans deletedTasks)
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Supprimer';
    deleteButton.addEventListener('click', () => {
        tasks = tasks.filter(t => t !== task);
        deletedTasks.push(task);
        renderTasks();
    });
    li.appendChild(deleteButton);

    return li;
}

// Modifier une tâche
function editTask(task, li) {
    const input = document.createElement('input');
    input.type = 'text';
    input.value = task.name;

    const dateInput = document.createElement('input');
    dateInput.type = 'date';
    dateInput.value = task.date;

    const validateButton = document.createElement('button');
    validateButton.textContent = 'Valider';

    li.innerHTML = '';
    li.appendChild(input);
    li.appendChild(dateInput);
    li.appendChild(validateButton);

    validateButton.addEventListener('click', () => {
        const newName = input.value.trim();
        const newDate = dateInput.value;

        if (!newName) {
            showError("Le nom de la tâche ne peut pas être vide");
            return;
        }
        if (newName !== task.name && tasks.some(t => t.name === newName)) {
            showError("Cette tâche existe déjà");
            return;
        }

        task.name = newName;
        task.date = newDate;
        renderTasks();
    });
}

// Afficher toutes les tâches
function renderTasks() {
    todoList.innerHTML = '';
    doneList.innerHTML = '';
    deletedList.innerHTML = '';

    tasks.forEach(task => {
        const li = createTaskElement(task);
        if (task.completed) doneList.appendChild(li);
        else todoList.appendChild(li);
    });

    deletedTasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = task.name + (task.date ? ` (${formatDate(new Date(task.date))})` : '');
        deletedList.appendChild(li);
    });
}

// date en jj/mm/aaaa
function formatDate(date) {
    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const y = date.getFullYear();
    return `${d}/${m}/${y}`;
}
