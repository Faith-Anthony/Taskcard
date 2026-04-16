// ============ STATE MANAGEMENT ============
const state = {
    title: 'Finish Internship Task',
    description: 'Complete the Stage 0 frontend task with proper accessibility and responsiveness. This involves building a clean, modern Todo Task Card component using semantic HTML, CSS, and JavaScript with full keyboard navigation support.',
    priority: 'high',
    status: 'pending',
    dueDate: new Date('2026-04-16T18:00:00Z'),
    completed: false,
    isEditing: false,
    isExpanded: false
};

// Store previous state for cancel operation
let previousState = { ...state };

// ============ DOM ELEMENTS ============
const todoCard = document.querySelector('[data-testid="test-todo-card"]');
const todoViewMode = document.querySelector('.todo-view-mode');
const editForm = document.querySelector('[data-testid="test-todo-edit-form"]');
const todoCheckbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const todoTitle = document.querySelector('[data-testid="test-todo-title"]');
const statusBadge = document.querySelector('[data-testid="test-todo-status"]');
const statusControl = document.querySelector('[data-testid="test-todo-status-control"]');
const priorityBadge = document.querySelector('[data-testid="test-todo-priority"]');
const timeRemainingElement = document.querySelector('[data-testid="test-todo-time-remaining"]');
const overdueIndicator = document.querySelector('[data-testid="test-todo-overdue-indicator"]');
const priorityIndicator = document.querySelector('[data-testid="test-todo-priority-indicator"]');
const expandToggle = document.querySelector('[data-testid="test-todo-expand-toggle"]');
const collapsibleSection = document.querySelector('[data-testid="test-todo-collapsible-section"]');
const todoDescription = document.querySelector('[data-testid="test-todo-description"]');
const editButton = document.querySelector('[data-testid="test-todo-edit-button"]');
const deleteButton = document.querySelector('[data-testid="test-todo-delete-button"]');
const saveButton = document.querySelector('[data-testid="test-todo-save-button"]');
const cancelButton = document.querySelector('[data-testid="test-todo-cancel-button"]');

// Edit form inputs
const editTitleInput = document.querySelector('[data-testid="test-todo-edit-title-input"]');
const editDescriptionInput = document.querySelector('[data-testid="test-todo-edit-description-input"]');
const editPrioritySelect = document.querySelector('[data-testid="test-todo-edit-priority-select"]');
const editDueDateInput = document.querySelector('[data-testid="test-todo-edit-due-date-input"]');

// ============ TIME CALCULATION FUNCTION ============
/**
 * Calculate the time difference between now and the due date
 * Returns a human-readable string
 */
function calculateTimeRemaining() {
    const now = new Date();
    const diffMs = state.dueDate - now;

    // If time has passed (overdue)
    if (diffMs < 0) {
        const overdueDiffMs = Math.abs(diffMs);
        const overdueSeconds = Math.floor(overdueDiffMs / 1000);
        const overdueMinutes = Math.floor(overdueSeconds / 60);
        const overdueHours = Math.floor(overdueMinutes / 60);
        const overdueDays = Math.floor(overdueHours / 24);
        const overdueWeeks = Math.floor(overdueDays / 7);
        const overdueMonths = Math.floor(overdueDays / 30);

        if (overdueMonths > 0) {
            return `Overdue by ${overdueMonths} month${overdueMonths > 1 ? 's' : ''}`;
        }
        if (overdueWeeks > 0) {
            return `Overdue by ${overdueWeeks} week${overdueWeeks > 1 ? 's' : ''}`;
        }
        if (overdueDays > 0) {
            return `Overdue by ${overdueDays} day${overdueDays > 1 ? 's' : ''}`;
        }
        if (overdueHours > 0) {
            return `Overdue by ${overdueHours} hour${overdueHours > 1 ? 's' : ''}`;
        }
        if (overdueMinutes > 0) {
            return `Overdue by ${overdueMinutes} minute${overdueMinutes > 1 ? 's' : ''}`;
        }
        return 'Overdue!';
    }

    // Convert to time units
    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);

    // Return appropriate format
    if (months > 0) {
        return `Due in ${months} month${months > 1 ? 's' : ''}`;
    }
    if (weeks > 0) {
        return `Due in ${weeks} week${weeks > 1 ? 's' : ''}`;
    }
    if (days > 1) {
        return `Due in ${days} days`;
    }
    if (days === 1) {
        return 'Due tomorrow';
    }
    if (hours > 1) {
        return `Due in ${hours} hours`;
    }
    if (hours === 1) {
        return 'Due in 1 hour';
    }
    if (minutes > 1) {
        return `Due in ${minutes} minutes`;
    }
    if (minutes === 1) {
        return 'Due in 1 minute';
    }
    if (seconds > 0) {
        return 'Due now!';
    }
    return 'Due now!';
}

/**
 * Update the time remaining display
 */
function updateTimeRemaining() {
    if (state.status === 'done') {
        timeRemainingElement.textContent = 'Completed';
        timeRemainingElement.classList.remove('overdue');
        timeRemainingElement.classList.add('completed');
        overdueIndicator.style.display = 'none';
        return;
    }

    const timeText = calculateTimeRemaining();
    timeRemainingElement.textContent = timeText;

    // Update styling and overdue indicator
    if (timeText.includes('Overdue')) {
        timeRemainingElement.classList.add('overdue');
        timeRemainingElement.classList.remove('completed');
        overdueIndicator.style.display = 'inline-block';
    } else {
        timeRemainingElement.classList.remove('overdue');
        timeRemainingElement.classList.remove('completed');
        overdueIndicator.style.display = 'none';
    }
}

/**
 * Render/update the UI based on current state
 */
function renderUI() {
    // Update title
    todoTitle.textContent = state.title;

    // Update description
    todoDescription.textContent = state.description;

    // Update checkbox
    todoCheckbox.checked = state.status === 'done' || state.completed;

    // Update status badge
    statusBadge.textContent = state.status.charAt(0).toUpperCase() + state.status.slice(1);
    statusBadge.classList.remove('in-progress', 'done');
    if (state.status === 'in-progress') {
        statusBadge.classList.add('in-progress');
    } else if (state.status === 'done') {
        statusBadge.classList.add('done');
    }

    // Update status control dropdown
    statusControl.value = state.status;

    // Update priority badge
    priorityBadge.textContent = state.priority.charAt(0).toUpperCase() + state.priority.slice(1);
    priorityBadge.classList.remove('medium', 'low');
    if (state.priority === 'medium') {
        priorityBadge.classList.add('medium');
    } else if (state.priority === 'low') {
        priorityBadge.classList.add('low');
    }

    // Update priority indicator class
    todoCard.classList.remove('priority-high', 'priority-medium', 'priority-low');
    todoCard.classList.add(`priority-${state.priority}`);

    // Update card state classes
    todoCard.classList.remove('completed', 'in-progress');
    if (state.status === 'done') {
        todoCard.classList.add('completed');
    } else if (state.status === 'in-progress') {
        todoCard.classList.add('in-progress');
    }

    // Update time remaining
    updateTimeRemaining();
}

/**
 * Toggle edit mode
 */
function toggleEditMode(open = true) {
    state.isEditing = open;

    if (open) {
        // Store current state for cancel
        previousState = { ...state };

        // Hide view mode, show edit form
        todoViewMode.style.display = 'none';
        editForm.style.display = 'flex';

        // Populate form with current values
        editTitleInput.value = state.title;
        editDescriptionInput.value = state.description;
        editPrioritySelect.value = state.priority;
        
        // Format date for datetime-local input (YYYY-MM-DDTHH:mm)
        const dateStr = state.dueDate.toISOString().slice(0, 16);
        editDueDateInput.value = dateStr;

        // Focus first input
        editTitleInput.focus();
    } else {
        // Show view mode, hide edit form
        todoViewMode.style.display = 'block';
        editForm.style.display = 'none';
    }
}

/**
 * Save changes from edit form
 */
function saveChanges() {
    state.title = editTitleInput.value.trim() || state.title;
    state.description = editDescriptionInput.value.trim() || state.description;
    state.priority = editPrioritySelect.value;
    
    if (editDueDateInput.value) {
        state.dueDate = new Date(editDueDateInput.value + ':00Z');
    }

    renderUI();
    toggleEditMode(false);
    console.log('Changes saved', state);
}

/**
 * Cancel edit and revert to previous state
 */
function cancelEdit() {
    state.title = previousState.title;
    state.description = previousState.description;
    state.priority = previousState.priority;
    state.status = previousState.status;
    state.dueDate = previousState.dueDate;
    
    renderUI();
    toggleEditMode(false);
}

/**
 * Toggle expand/collapse of description
 */
function toggleExpand() {
    state.isExpanded = !state.isExpanded;
    
    if (state.isExpanded) {
        collapsibleSection.classList.remove('collapsed');
        expandToggle.setAttribute('aria-expanded', 'true');
    } else {
        collapsibleSection.classList.add('collapsed');
        expandToggle.setAttribute('aria-expanded', 'false');
    }
}

/**
 * Sync status with checkbox
 */
function syncStatusAndCheckbox(source) {
    if (source === 'checkbox') {
        if (todoCheckbox.checked) {
            state.status = 'done';
            state.completed = true;
        } else {
            state.status = 'pending';
            state.completed = false;
        }
    } else if (source === 'status-control') {
        state.status = statusControl.value;
        if (statusControl.value === 'done') {
            state.completed = true;
            todoCheckbox.checked = true;
        } else {
            state.completed = false;
            todoCheckbox.checked = false;
        }
    }
    
    renderUI();
}

// ============ EVENT LISTENERS ============

// Checkbox change
todoCheckbox.addEventListener('change', function () {
    syncStatusAndCheckbox('checkbox');
});

// Status control change
statusControl.addEventListener('change', function () {
    syncStatusAndCheckbox('status-control');
});

// Edit button
editButton.addEventListener('click', function () {
    console.log('edit clicked');
    toggleEditMode(true);
});

// Delete button
deleteButton.addEventListener('click', function () {
    alert('Delete clicked');
});

// Save button
saveButton.addEventListener('click', function () {
    saveChanges();
});

// Cancel button
cancelButton.addEventListener('click', function () {
    cancelEdit();
});

// Expand/collapse toggle
expandToggle.addEventListener('click', function () {
    toggleExpand();
});

expandToggle.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleExpand();
    }
});

// Edit form validation (Enter to save, Escape to cancel)
editForm.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.ctrlKey) {
        saveChanges();
    }
    if (e.key === 'Escape') {
        cancelEdit();
    }
});

// Allow Enter key on buttons
[editButton, deleteButton, saveButton, cancelButton].forEach(btn => {
    btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});

// ============ INITIALIZATION ============
// Initial render
renderUI();

// Update time remaining on page load
updateTimeRemaining();

// Update time remaining every 30 seconds
setInterval(updateTimeRemaining, 30000);
