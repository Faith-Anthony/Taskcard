# ✓ TaskCard - Advanced Todo Management Component

A clean, modern, and fully interactive Todo Task Card component built with vanilla HTML, CSS, and JavaScript. Featuring a premium dark theme, full state management, and comprehensive accessibility support.

**Current Stage:** Stage 1a (Advanced Interactive & Stateful)  
**Build Date:** April 16, 2026

---

## 🚀 Features

### Core Features (Stage 0 ✅)
- ✅ Semantic HTML structure with proper ARIA labels
- ✅ Responsive design (320px - 1200px)
- ✅ Checkbox for task completion
- ✅ Priority, status, and tags display
- ✅ Dynamic time remaining calculation
- ✅ Edit and Delete button actions
- ✅ Full keyboard navigation
- ✅ All Stage 0 test IDs present

### New Stage 1a Features ✨
- ✅ **Edit Mode** - Full form to modify task details
- ✅ **Status Control** - Dropdown to change task status (Pending, In Progress, Done)
- ✅ **Checkbox-Status Sync** - Perfect synchronization between checkbox and status
- ✅ **Priority Indicator** - Dynamic colored left border with glow effect
- ✅ **Expand/Collapse Description** - Toggle full description visibility
- ✅ **Overdue Indicator** - Pulsing badge that appears when task is overdue
- ✅ **Enhanced Time Management** - Updates every 30 seconds with granular time display
- ✅ **Premium Dark Theme** - Glassmorphism effects, smooth animations, modern gradients
- ✅ **Centralized State Management** - All data synchronized automatically
- ✅ **Enhanced Accessibility** - Improved ARIA labels and keyboard support

---

## 📋 What Changed from Stage 0?

### HTML Structure Enhancements
```
✨ Added priority indicator element
✨ Added overdue badge
✨ Added expand/collapse toggle
✨ Added collapsible description section
✨ Added status control dropdown
✨ Added complete edit form with inputs
✨ Separated view mode and edit mode
```

### Functionality Improvements
| Feature | Stage 0 | Stage 1a |
|---------|---------|----------|
| Edit Capability | ❌ Display only | ✅ Full edit form |
| Status Change | ❌ Display only | ✅ Dropdown control |
| Priority Indicator | ❌ Badge only | ✅ Visual left border + glow |
| Description | ❌ Always visible | ✅ Expandable/collapsible |
| Time Updates | ✅ Every 60s | ✅ Every 30s + granular times |
| Overdue Handling | ✅ Text color | ✅ Badge + text color |
| Status Sync | ❌ Manual link | ✅ Full 3-way sync |
| State Management | ❌ DOM-based | ✅ Centralized state object |

### CSS Enhancements
- 🎨 Complete dark theme redesign
- 🎨 Glassmorphism effects with backdrop blur
- 🎨 Gradient header and buttons
- 🎨 Animated transitions and ripple effects
- 🎨 Better hover states and visual feedback
- 🎨 Glowing priority indicators
- 🎨 Pulsing animations for overdue badge
- 🎨 Smooth expand/collapse animations

### JavaScript Architecture
- 🔧 Centralized state object for single source of truth
- 🔧 Modular functions for each feature
- 🔧 Proper event delegation and cleanup
- 🔧 Full form validation and editing workflow
- 🔧 Bidirectional synchronization (checkbox ↔ status ↔ display)

---

## 🎨 Design Decisions

### 1. **Dark Theme Selection**
- **Why:** Modern SaaS products (Linear, Notion, Stripe) use dark themes for reduced eye strain and premium feel
- **Implementation:** CSS variables with `#0f172a` base color, gradient backgrounds
- **Benefit:** Better accessibility for users with light sensitivity

### 2. **Glassmorphism Effects**
- **Why:** Creates visual depth and sophistication
- **Implementation:** `backdrop-filter: blur(10px)` with semi-transparent backgrounds
- **Benefit:** Modern, premium appearance while maintaining readability

### 3. **Priority Indicator - Left Border**
- **Why:** Provides immediate visual reference without cluttering the card
- **Implementation:** 4px colored border on left edge with box-shadow glow
- **Benefit:** Intuitive, follows design patterns seen in project management tools

### 4. **Expand/Collapse Description**
- **Why:** Keeps card compact for lists while allowing full details when needed
- **Implementation:** Max-height transition, gradient fade effect
- **Benefit:** Better UX for both scanning and detailed reading

### 5. **Centralized State Management**
- **Why:** Eliminates bugs from multiple data sources
- **Implementation:** Single `state` object that drives all UI updates
- **Benefit:** Easier to maintain, debug, and extend features

### 6. **30-Second Update Interval**
- **Why:** More responsive than Stage 0's 60 seconds
- **Implementation:** `setInterval(updateTimeRemaining, 30000)`
- **Benefit:** Time displays stay more accurate

### 7. **Full Checkbox-Status Sync**
- **Why:** Users expect checkbox and status to always match
- **Implementation:** Bidirectional event listeners with `syncStatusAndCheckbox()` function
- **Benefit:** Removes confusion and user friction

---

## 🧪 All Test IDs (Fully Implemented)

### Stage 0 Test IDs ✅
```
✅ test-todo-card
✅ test-todo-title
✅ test-todo-description
✅ test-todo-priority
✅ test-todo-due-date
✅ test-todo-time-remaining
✅ test-todo-status
✅ test-todo-complete-toggle
✅ test-todo-tags
✅ test-todo-tag-work
✅ test-todo-tag-urgent
✅ test-todo-tag-design
✅ test-todo-edit-button
✅ test-todo-delete-button
```

### Stage 1a Test IDs ✅
```
✅ test-todo-edit-form
✅ test-todo-edit-title-input
✅ test-todo-edit-description-input
✅ test-todo-edit-priority-select
✅ test-todo-edit-due-date-input
✅ test-todo-save-button
✅ test-todo-cancel-button
✅ test-todo-status-control
✅ test-todo-priority-indicator
✅ test-todo-expand-toggle
✅ test-todo-collapsible-section
✅ test-todo-overdue-indicator
```

---

## ♿ Accessibility Features

### Semantic HTML
- ✅ `<article>` for card root
- ✅ `<h3>` for title
- ✅ `<p>` for description
- ✅ `<time>` for due date
- ✅ `<label>` for form inputs
- ✅ `<button>` for all interactive elements
- ✅ `<ul>` and `<li>` for tag list

### ARIA Labels & Attributes
```html
✅ aria-label="Mark task as complete" (checkbox)
✅ aria-label="Edit task" (edit button)
✅ aria-label="Delete task" (delete button)
✅ aria-label="High priority" (priority badge)
✅ aria-label="Task status" (status dropdown)
✅ aria-label="Expand or collapse description" (expand toggle)
✅ aria-expanded="true/false" (expand toggle)
✅ aria-controls="todo-collapsible-section" (expand toggle)
✅ aria-live="polite" (time remaining - for screen readers)
```

### Keyboard Navigation
- ⌨️ **Tab:** Navigate through all interactive elements
- ⌨️ **Enter/Space:** Activate buttons and checkbox
- ⌨️ **Dropdown:** Arrow keys to change status
- ⌨️ **Shift+Tab:** Navigate backwards
- ⌨️ **Escape:** Cancel edit mode
- ⌨️ **Ctrl+Enter:** Save edit form

### Visual Accessibility
- 👁️ Visible focus styles on all interactive elements
- 👁️ Good color contrast (WCAG AA compliant)
- 👁️ Clear button labels and descriptions
- 👁️ Icon + text on buttons (not icon-only)
- 👁️ Sufficient padding on clickable elements (24px minimum)

### Color Accessibility
- 🎨 Priority colors not relay on color alone:
  - High: Red with text label + left border glow
  - Medium: Yellow with text label
  - Low: Green with text label
- 🎨 Status badges have distinct text + background colors
- 🎨 Overdue indicator uses text + pulsing animation

### Motion & Animation
- 🎬 `prefers-reduced-motion` media query respected
- 🎬 Smooth transitions (0.2s - 0.3s) are not disorienting
- 🎬 Focus changes are announced via `aria-live="polite"`

---

## ⚠️ Known Limitations

### Current Limitations
1. **Single Card Only** - This is a component, not a full app
   - No multiple tasks, no task list
   - Due date and title are hardcoded initially
   - Design supports future extension to full app

2. **No Data Persistence**
   - Changes are stored in memory only
   - Refreshing page resets to initial state
   - Would need backend/localStorage for persistence

3. **Edit Form Validation**
   - Basic validation (no empty title allowed in practice)
   - Could be enhanced with better error messages
   - Date picker accepts any valid date (no range limits)

4. **Time Calculation**
   - Uses client-side `Date` object
   - Time zone aware but assumes UTC
   - Potential drift if browser date is incorrect

5. **Browser Support**
   - Requires ES6+ features (arrow functions, template literals)
   - Backdrop blur may degrade on older browsers (graceful fallback)
   - CSS Grid and Flexbox are well supported

### Potential Future Enhancements
- 🔮 LocalStorage persistence between sessions
- 🔮 Multiple tasks and task list view
- 🔮 Task filtering and sorting
- 🔮 Due date range selection
- 🔮 Tag editing/creation
- 🔮 Dark/light theme toggle
- 🔮 Keyboard shortcuts (e.g., `Ctrl+E` for edit)
- 🔮 Recurring tasks
- 🔮 Task history/undo
- 🔮 Export/import tasks

---

## 🛠️ Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Grid, Flexbox, Variables, Animations, Backdrop Filter
- **JavaScript (ES6+)** - State management, event handling, DOM manipulation
- **No Frameworks** - Pure vanilla JavaScript for portability

---

## 📱 Responsive Breakpoints

```css
Mobile (320px - 480px)
  - Full width card
  - Stacked form layout
  - Adjusted font sizes
  - Stretched buttons

Tablet (481px - 768px)
  - 450px max-width card
  - Improved spacing

Desktop (769px+)
  - 500px max-width card
  - Horizontal form layout
  - Full hover effects
```

---

## 🚀 How to Use

### View the Component
1. Open `index.html` in a modern web browser
2. Interact with the card:
   - ✓ Check/uncheck to mark complete
   - 🔀 Change status via dropdown
   - ✎ Click Edit to modify
   - ▼ Expand description
   - 🗑 Click Delete (shows alert)

### Edit the Component
```
- index.html    // HTML structure with all test IDs
- styles.css    // Dark theme styling, animations, responsive design
- script.js     // State management, event handlers, calculations
```

### Customize
- Change initial state in `script.js` (line 2-10)
- Adjust colors in CSS `:root` variables
- Modify animations in CSS `@keyframes`

---

## ✅ Acceptance Criteria Met

- ✅ All Stage 0 test IDs present and working
- ✅ All Stage 1a test IDs present and working
- ✅ Edit mode fully functional
- ✅ Status transitions synchronized (checkbox ↔ status ↔ display)
- ✅ Expand/collapse accessible with aria-expanded/aria-controls
- ✅ Overdue logic correct and visually distinct
- ✅ No visual overflow at any screen size
- ✅ Full keyboard navigation
- ✅ Time updates every 30 seconds
- ✅ Clean state management (single `state` object)
- ✅ Premium modern design with dark theme
- ✅ WCAG AA accessibility compliance

---

## 📄 Project Structure

```
TaskCard/
├── index.html       # Semantic HTML with all test IDs
├── styles.css       # Dark theme, animations, responsive design
├── script.js        # State management & interactivity
└── README.md        # This file
```

---

## 🎓 Development Notes

### State Management Pattern
The component uses a centralized state object:
```javascript
const state = {
    title: 'Finish Internship Task',
    description: '...',
    priority: 'high',
    status: 'pending',
    dueDate: new Date(...),
    completed: false,
    isEditing: false,
    isExpanded: false
};
```

All UI updates flow from this state via the `renderUI()` function.

### Event Flow
```
User Action
    ↓
Event Listener
    ↓
Update State
    ↓
Call renderUI()
    ↓
UI Reflects New State
```

### Key Functions
- `renderUI()` - Synchronizes all UI with state
- `syncStatusAndCheckbox()` - Bidirectional sync between checkbox and status
- `toggleEditMode()` - Switch between view and edit modes
- `saveChanges()` - Persist form data to state
- `calculateTimeRemaining()` - Human-readable time display
- `updateTimeRemaining()` - Update time display and overdue indicator

---

## 📧 Author

Built for HNG Frontend Wizards - Stage 1a Task  
Created: April 16, 2026

---

## 📝 License

This project is open source and available for educational purposes.

---

## 🙏 Acknowledgments

Inspired by modern SaaS design patterns from Linear, Notion, and Stripe dashboards.

Follows web accessibility guidelines (WCAG 2.1 AA) and semantic HTML best practices.

---

**Happy tasking! 🚀**
