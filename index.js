document.getElementById('addtodo').addEventListener('click', addTask);
document.addEventListener('DOMContentLoaded', loadTasks);

function addTask() {
    let newTask = document.getElementById('newtask');
    let warning = document.getElementById('warning');
    let todoText = newTask.value.trim();
    let outCome = document.getElementById('outcome');

    // Clear previous warnings
    warning.innerHTML = "";
    warning.style.color = "red";

    if (todoText === "") {
        warning.innerHTML = "⚠ Please enter a task";
        return;
    }

    createTaskElement(todoText, false);
    saveTasks();
    
    newTask.value = "";
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#outcome li').forEach(li => {
        tasks.push({
            text: li.querySelector('span').textContent,
            completed: li.querySelector('span').classList.contains('completed')
        });
    });
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem('todo-tasks') || '[]');
    savedTasks.forEach(task => {
        createTaskElement(task.text, task.completed);
    });
}

function createTaskElement(text, isCompleted) {
    let outCome = document.getElementById('outcome');
    let newTask = document.getElementById('newtask');
    let warning = document.getElementById('warning');

    // Create elements
    let list = document.createElement('li');
    let taskText = document.createElement('span');
    taskText.textContent = text;
    if (isCompleted) taskText.classList.add("completed");

    let btnGroup = document.createElement('div');
    btnGroup.style.display = "flex";
    btnGroup.style.gap = "15px";

    // Done Button
    let doneBtn = document.createElement('button');
    doneBtn.textContent = '✔';
    doneBtn.className = 'btn';
    doneBtn.addEventListener('click', () => {
        taskText.classList.toggle("completed");
        saveTasks();
    });

    // Edit Button
    let editBtn = document.createElement('button');
    editBtn.textContent = '✏';
    editBtn.className = 'btn';
    editBtn.style.backgroundColor = "orange";
    editBtn.addEventListener('click', () => {
        newTask.value = taskText.textContent;
        list.remove();
        saveTasks();
        warning.innerHTML = "✏ Editing mode...";
        warning.style.color = "green";
    });
    
    // Delete Button
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑';
    deleteBtn.className = 'btn';
    deleteBtn.style.backgroundColor = "red";
    deleteBtn.addEventListener('click', () => {
        list.remove();
        saveTasks();
    });

    btnGroup.append(doneBtn, editBtn, deleteBtn);
    list.append(taskText, btnGroup);
    outCome.appendChild(list);
}