// ============ DOM ELEMENTS ============
const todoCard = document.querySelector('[data-testid="test-todo-card"]');
const todoCheckbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const todoTitle = document.querySelector('[data-testid="test-todo-title"]');
const statusBadge = document.querySelector('[data-testid="test-todo-status"]');
const timeRemainingElement = document.querySelector('[data-testid="test-todo-time-remaining"]');
const editButton = document.querySelector('[data-testid="test-todo-edit-button"]');
const deleteButton = document.querySelector('[data-testid="test-todo-delete-button"]');

// ============ CONSTANTS ============
const DUE_DATE = new Date('2026-04-16T18:00:00Z'); // April 16, 2026, 18:00 UTC

// ============ TIME CALCULATION FUNCTION ============
/**
 * Calculate the time difference between now and the due date
 * Returns a human-readable string
 */
function calculateTimeRemaining() {
    const now = new Date();
    const diffMs = DUE_DATE - now;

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
    const timeText = calculateTimeRemaining();
    timeRemainingElement.textContent = timeText;

    // Update styling for overdue
    if (timeText.includes('Overdue')) {
        timeRemainingElement.classList.add('overdue');
    } else {
        timeRemainingElement.classList.remove('overdue');
    }
}

// ============ CHECKBOX BEHAVIOR ============
todoCheckbox.addEventListener('change', function () {
    if (this.checked) {
        // Mark as completed
        todoCard.classList.add('completed');
        statusBadge.textContent = 'Done';
        statusBadge.classList.add('done');
    } else {
        // Mark as pending
        todoCard.classList.remove('completed');
        statusBadge.textContent = 'Pending';
        statusBadge.classList.remove('done');
    }
});

// ============ BUTTON EVENT LISTENERS ============
editButton.addEventListener('click', function () {
    console.log('edit clicked');
});

deleteButton.addEventListener('click', function () {
    alert('Delete clicked');
});

// ============ KEYBOARD ACCESSIBILITY ============
// Ensure buttons and checkbox are keyboard accessible
editButton.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
    }
});

deleteButton.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
    }
});

// ============ INITIALIZATION ============
// Update time remaining on page load
updateTimeRemaining();

// Update time remaining every 60 seconds
setInterval(updateTimeRemaining, 60000);
