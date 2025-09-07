document.addEventListener('DOMContentLoaded', () => {

    // --- DOM Elements ---
    const taskInput = document.getElementById('task-input');
    const addTaskButton = document.getElementById('add-task-button');
    const taskList = document.getElementById('task-list');
    const dateDisplay = document.getElementById('date-display');

    // --- Display Current Date ---
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = today.toLocaleDateString('en-US', options);

    // --- Functions ---
    const addTask = () => {
        const taskText = taskInput.value.trim();

        if (taskText === '') {
            alert('Please enter a task.');
            return;
        }

        // Create the list item element
        const li = document.createElement('li');

        // Create the span for the task text
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;

        // Create the delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '×';
        deleteButton.className = 'delete-btn';
        deleteButton.title = 'Delete Task';

        // Append elements to the list item
        li.appendChild(taskSpan);
        li.appendChild(deleteButton);

        // Add the new task to the list
        taskList.appendChild(li);

        // Clear the input field
        taskInput.value = '';
        taskInput.focus();
    };

    const handleTaskListClick = (event) => {
        const target = event.target;
        const li = target.closest('li');

        if (!li) return;

        // Check if the task text (span) was clicked to toggle completion
        if (target.tagName === 'SPAN') {
            li.classList.toggle('completed');
        }

        // Check if the delete button was clicked
        if (target.classList.contains('delete-btn')) {
            li.style.opacity = '0';
            setTimeout(() => {
                li.remove();
            }, 300); // Wait for the fade out transition
        }
    };

    // --- Event Listeners ---
    addTaskButton.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    taskList.addEventListener('click', handleTaskListClick);

});