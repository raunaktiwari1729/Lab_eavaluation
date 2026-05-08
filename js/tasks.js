// ============================================
// TASK MANAGER - Task Management Functions
// ============================================

// Add Task
function addTask() {
    const input = document.getElementById('taskInput');
    const priority = document.getElementById('prioritySelect').value;
    const taskText = input.value.trim();

    if (!taskText) {
        showNotification('Please enter a task name', 'error');
        return;
    }

    const task = {
        id: Date.now(),
        name: taskText,
        priority: priority,
        completed: false,
        createdAt: new Date().toLocaleDateString()
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    input.value = '';
    input.focus();

    showNotification(`✅ Task added: ${taskText}`, 'success');
}

// Delete Task
function deleteTask(id) {
    const task = tasks.find(t => t.id === id);
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();

    showNotification(`❌ Task deleted: ${task.name}`, 'info');
}

// Toggle Task Completion
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();

        const message = task.completed 
            ? `✓ Task completed: ${task.name}` 
            : `Task uncompleted: ${task.name}`;
        showNotification(message, 'info');
    }
}

// Filter Tasks
function filterTasks(filter) {
    currentFilter = filter;

    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    renderTasks();
}

// Render Tasks
function renderTasks() {
    const tasksList = document.getElementById('tasksList');
    tasksList.innerHTML = '';

    let filteredTasks = tasks;
    if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    } else if (currentFilter === 'pending') {
        filteredTasks = tasks.filter(t => !t.completed);
    }

    if (filteredTasks.length === 0) {
        tasksList.innerHTML = '<p style="text-align: center; color: #999; padding: 2rem;">No tasks yet</p>';
    } else {
        filteredTasks.forEach(task => {
            const taskItem = document.createElement('div');
            taskItem.className = 'task-item';

            taskItem.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                    onchange="toggleTask(${task.id})">
                <label class="task-label ${task.completed ? 'completed' : ''}">
                    <span class="task-name">${task.name}</span>
                    <span class="task-priority ${task.priority.toLowerCase()}">${task.priority}</span>
                </label>
                <span class="task-date">Added: ${task.createdAt}</span>
                <button class="task-delete" onclick="deleteTask(${task.id})">✕</button>
            `;
            tasksList.appendChild(taskItem);
        });
    }

    updateTaskStats();
}

// Update Task Statistics
function updateTaskStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById('totalTasksCount').textContent = total;
    document.getElementById('completedTasksCount').textContent = completed;
    document.getElementById('pendingTasksCount').textContent = pending;
}
