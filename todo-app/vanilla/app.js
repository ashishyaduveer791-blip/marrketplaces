// To-Do List App - Vanilla JavaScript

class TodoApp {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.currentSearch = '';
        this.editingTaskId = null;
        
        this.init();
    }
    
    init() {
        this.loadFromLocalStorage();
        this.setupEventListeners();
        this.setupTheme();
        this.render();
    }
    
    setupEventListeners() {
        // Add task
        document.getElementById('addBtn').addEventListener('click', () => this.addTask());
        document.getElementById('taskInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        
        // Filter
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.setFilter(e.target.dataset.filter));
        });
        
        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.currentSearch = e.target.value.toLowerCase();
            this.render();
        });
        
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
        
        // Actions
        document.getElementById('clearCompletedBtn').addEventListener('click', () => this.clearCompleted());
        document.getElementById('clearAllBtn').addEventListener('click', () => this.clearAll());
        
        // Modal
        document.getElementById('closeModalBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('cancelEditBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('saveEditBtn').addEventListener('click', () => this.saveEdit());
    }
    
    addTask() {
        const input = document.getElementById('taskInput');
        const text = input.value.trim();
        
        if (!text) {
            alert('Please enter a task');
            return;
        }
        
        const category = document.getElementById('categorySelect').value;
        const priority = document.getElementById('prioritySelect').value;
        const dueDate = document.getElementById('dueDateInput').value;
        
        const task = {
            id: Date.now(),
            text,
            category,
            priority,
            dueDate,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.tasks.unshift(task);
        this.saveToLocalStorage();
        this.render();
        
        // Reset form
        input.value = '';
        document.getElementById('dueDateInput').value = '';
        input.focus();
    }
    
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveToLocalStorage();
            this.render();
        }
    }
    
    deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(t => t.id !== id);
            this.saveToLocalStorage();
            this.render();
        }
    }
    
    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            this.editingTaskId = id;
            document.getElementById('editTaskInput').value = task.text;
            document.getElementById('editCategory').value = task.category;
            document.getElementById('editPriority').value = task.priority;
            document.getElementById('editDueDate').value = task.dueDate || '';
            
            document.getElementById('editModal').classList.add('active');
        }
    }
    
    saveEdit() {
        const task = this.tasks.find(t => t.id === this.editingTaskId);
        if (task) {
            task.text = document.getElementById('editTaskInput').value.trim();
            task.category = document.getElementById('editCategory').value;
            task.priority = document.getElementById('editPriority').value;
            task.dueDate = document.getElementById('editDueDate').value;
            
            this.saveToLocalStorage();
            this.render();
            this.closeModal();
        }
    }
    
    closeModal() {
        document.getElementById('editModal').classList.remove('active');
        this.editingTaskId = null;
    }
    
    setFilter(filter) {
        this.currentFilter = filter;
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        this.render();
    }
    
    getFilteredTasks() {
        let filtered = this.tasks;
        
        // Filter by status
        if (this.currentFilter === 'active') {
            filtered = filtered.filter(t => !t.completed);
        } else if (this.currentFilter === 'completed') {
            filtered = filtered.filter(t => t.completed);
        }
        
        // Filter by search
        if (this.currentSearch) {
            filtered = filtered.filter(t => 
                t.text.toLowerCase().includes(this.currentSearch) ||
                t.category.toLowerCase().includes(this.currentSearch)
            );
        }
        
        return filtered;
    }
    
    clearCompleted() {
        if (confirm('Delete all completed tasks?')) {
            this.tasks = this.tasks.filter(t => !t.completed);
            this.saveToLocalStorage();
            this.render();
        }
    }
    
    clearAll() {
        if (confirm('Delete all tasks? This cannot be undone.')) {
            this.tasks = [];
            this.saveToLocalStorage();
            this.render();
        }
    }
    
    updateStats() {
        const total = this.tasks.length;
        const active = this.tasks.filter(t => !t.completed).length;
        const completed = this.tasks.filter(t => t.completed).length;
        
        document.getElementById('totalCount').textContent = total;
        document.getElementById('activeCount').textContent = active;
        document.getElementById('completedCount').textContent = completed;
    }
    
    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
    
    getPriorityEmoji(priority) {
        const emojis = { high: '🔴', medium: '🟡', low: '🟢' };
        return emojis[priority] || '🟡';
    }
    
    getCategoryEmoji(category) {
        const emojis = {
            work: '💼',
            personal: '👤',
            shopping: '🛒',
            health: '❤️'
        };
        return emojis[category] || '📝';
    }
    
    render() {
        this.updateStats();
        const filtered = this.getFilteredTasks();
        const tasksList = document.getElementById('tasksList');
        const emptyState = document.getElementById('emptyState');
        
        tasksList.innerHTML = filtered.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}">
                <input 
                    type="checkbox" 
                    class="task-checkbox"
                    ${task.completed ? 'checked' : ''}
                    onchange="app.toggleTask(${task.id})"
                >
                <div class="task-content">
                    <div class="task-text">${this.escapeHtml(task.text)}</div>
                    <div class="task-meta-info">
                        <span class="task-badge badge-category">
                            ${this.getCategoryEmoji(task.category)} ${task.category}
                        </span>
                        <span class="task-badge badge-priority ${task.priority}">
                            ${this.getPriorityEmoji(task.priority)} ${task.priority}
                        </span>
                        ${task.dueDate ? `
                            <span class="task-badge badge-date">
                                📅 ${this.formatDate(task.dueDate)}
                            </span>
                        ` : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-btn edit" onclick="app.editTask(${task.id})">Edit</button>
                    <button class="task-btn delete" onclick="app.deleteTask(${task.id})">Delete</button>
                </div>
            </div>
        `).join('');
        
        emptyState.style.display = filtered.length === 0 ? 'block' : 'none';
    }
    
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
    
    toggleTheme() {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    }
    
    setupTheme() {
        const theme = localStorage.getItem('theme');
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
        }
    }
    
    saveToLocalStorage() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
    
    loadFromLocalStorage() {
        const stored = localStorage.getItem('tasks');
        if (stored) {
            try {
                this.tasks = JSON.parse(stored);
            } catch (e) {
                console.error('Error loading tasks:', e);
                this.tasks = [];
            }
        }
    }
}

// Initialize the app
const app = new TodoApp();