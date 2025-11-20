const taskNameInput = document.getElementById('task-name');
const taskDateInput = document.getElementById('task-date');
const addTaskButton = document.getElementById('add-task');
const todoList = document.getElementById('todo-list');
const doneList = document.getElementById('done-list');
const errorMessage = document.getElementById('error-message');

let tasks = []; 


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

function showError(msg) {
    errorMessage.textContent = msg;
    setTimeout(() => errorMessage.textContent = '', 3000);
}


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

    const editButton = document.createElement('button');
    editButton.textContent = 'Modifier';
    editButton.addEventListener('click', () => editTask(task, li, nameSpan, dateSpan, editButton));

    const toggleButton = document.createElement('button');
    toggleButton.textContent = task.completed ? 'En cours' : 'Terminé';
    toggleButton.addEventListener('click', () => {
        task.completed = !task.completed;
        renderTasks();
    });

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Supprimer';
    deleteButton.addEventListener('click', () => {
        tasks = tasks.filter(t => t !== task);
        renderTasks();
    });

    li.appendChild(editButton);
    li.appendChild(toggleButton);
    li.appendChild(deleteButton);

    return li;
}


function editTask(task, li, nameSpan, dateSpan, editButton) {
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


function renderTasks() {
    todoList.innerHTML = '';
    doneList.innerHTML = '';

    tasks.forEach(task => {
        const li = createTaskElement(task);
        if (task.completed) doneList.appendChild(li);
        else todoList.appendChild(li);
    });
}


function formatDate(date) {
    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const y = date.getFullYear();
    return `${d}/${m}/${y}`;
}
