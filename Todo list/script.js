/**
 * TaskFlow - Modern To-Do List Application
 * A vanilla JavaScript task management application with local storage persistence
 * @author Rajavardhan-714
 */

// ===== DOM Elements =====
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const taskCount = document.getElementById('task-count');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const filterBtns = document.querySelectorAll('.filter-btn');

// ===== State =====
// Load tasks from localStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem('taskflow-tasks')) || [];
// Current filter state: 'all', 'active', or 'completed'
let currentFilter = 'all';

// ===== Persistence =====
/**
 * Saves the current tasks array to localStorage
 * Enables data persistence across browser sessions
 */
function saveTasks() {
  localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
}

// ===== Rendering =====
/**
 * Main render function that updates the UI based on current state
 * Filters tasks, creates DOM elements, and attaches event listeners
 */
function render() {
  taskList.innerHTML = '';

  // Filter tasks based on current filter setting
  const filtered = tasks.filter(task => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  if (filtered.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
  }

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.classList.add('task-item');
    if (task.completed) li.classList.add('completed');
    li.dataset.id = task.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Mark "${task.text}" as ${task.completed ? 'active' : 'completed'}`);

    const span = document.createElement('span');
    span.classList.add('task-text');
    span.textContent = task.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.setAttribute('aria-label', `Delete "${task.text}"`);
    deleteBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

    // Event: toggle completion
    checkbox.addEventListener('change', () => toggleTask(task.id));

    // Event: delete task
    deleteBtn.addEventListener('click', () => deleteTask(task.id, li));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateCount();
}

// ===== Add Task =====
/**
 * Creates a new task and adds it to the beginning of the tasks array
 * @param {string} text - The task description
 */
function addTask(text) {
  const task = {
    id: Date.now().toString(),  // Use timestamp as unique ID
    text: text.trim(),
    completed: false,
  };
  tasks.unshift(task);  // Add to beginning for newest-first ordering
  saveTasks();
  render();
}

// ===== Toggle Task =====
/**
 * Toggles the completion status of a task
 * @param {string} id - The unique task ID
 */
function toggleTask(id) {
  tasks = tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveTasks();
  render();
}

// ===== Delete Task =====
/**
 * Deletes a task with a slide-out animation
 * @param {string} id - The unique task ID
 * @param {HTMLElement} element - The task's DOM element for animation
 */
function deleteTask(id, element) {
  element.classList.add('removing');
  // Wait for animation to complete before removing from state
  element.addEventListener('animationend', () => {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    render();
  });
}

// ===== Clear Completed =====
/**
 * Removes all completed tasks from the list
 */
function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  render();
}

// ===== Count =====
/**
 * Updates the task counter display in the footer
 * Shows count of active tasks and total tasks
 */
function updateCount() {
  const active = tasks.filter(t => !t.completed).length;
  const total = tasks.length;
  taskCount.textContent = `${active} active / ${total} total`;
}

// ===== Filter =====
/**
 * Changes the current filter and updates the UI
 * @param {string} filter - The filter to apply ('all', 'active', or 'completed')
 */
function setFilter(filter) {
  currentFilter = filter;
  // Update active state on filter buttons
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  render();
}

// ===== Event Listeners =====
taskForm.addEventListener('submit', e => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  addTask(text);
  taskInput.value = '';
  taskInput.focus();
});

clearCompletedBtn.addEventListener('click', clearCompleted);

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

// ===== Initial Render =====
render();
