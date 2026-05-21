// ========================================
// GLOBAL STATE & CONSTANTS
// ========================================

let tasks = [];
let links = [];
let pomoDuration = 25; // minutes
let pomoTimeLeft = pomoDuration * 60; // seconds
let pomoInterval = null;
let pomoRunning = false;
let filterActive = false;
let currentSort = 'latest';
let linksSort = 'a-z';
let pendingNewTasks = [];
let swipedTaskId = null;

// ========================================
// UTILITY FUNCTIONS
// ========================================

function formatDate(dateString) {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const day = String(date.getDate()).padStart(2, '0');
    const month = months[date.getMonth()];
    return `${day}-${month}`;
}

function formatTime(dateString) {
    if (!dateString) return '—';
    const date = new Date(dateString);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

function getGreeting() {
    const hour = new Date().getHours();
    const userName = localStorage.getItem('userName') || 'Friend';
    
    if (hour >= 5 && hour < 12) {
        return `Good morning, ${userName}! 👷`;
    } else if (hour >= 12 && hour < 15) {
        return `Good afternoon, ${userName}! 🔆`;
    } else if (hour >= 15 && hour < 18) {
        return `Good evening, ${userName}! 🌇`;
    } else {
        return `Good night, ${userName}! 🌙`;
    }
}

function updateDateTime() {
    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const dayName = days[now.getDay()];
    const day = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    document.getElementById('greetingText').textContent = getGreeting();
    document.getElementById('datetimeText').textContent = `${dayName}, ${day} ${month} ${year} — ${hours}:${minutes}`;
}

// ========================================
// LOCALSTORAGE FUNCTIONS
// ========================================

function loadData() {
    const savedTasks = localStorage.getItem('tasks');
    const savedLinks = localStorage.getItem('links');
    const savedPomoDuration = localStorage.getItem('pomoDuration');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    
    if (savedLinks) {
        links = JSON.parse(savedLinks);
    }
    
    if (savedPomoDuration) {
        pomoDuration = parseInt(savedPomoDuration);
        pomoTimeLeft = pomoDuration * 60;
    }
    
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function saveLinks() {
    localStorage.setItem('links', JSON.stringify(links));
}

function saveTheme(theme) {
    localStorage.setItem('theme', theme);
}

// ========================================
// THEME TOGGLE
// ========================================

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-icon');
    icon.textContent = theme === 'dark' ? '🌙' : '☀️';
}

document.getElementById('themeToggle').addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    saveTheme(newTheme);
    updateThemeIcon(newTheme);
});

// ========================================
// FIRST VISIT POPUP
// ========================================

function checkFirstVisit() {
    const userName = localStorage.getItem('userName');
    if (!userName) {
        document.getElementById('welcomeModal').classList.add('active');
    }
}

document.getElementById('welcomeSubmitBtn').addEventListener('click', () => {
    const nameInput = document.getElementById('nameInput');
    const name = nameInput.value.trim();
    const errorMsg = document.getElementById('nameError');
    
    if (!name) {
        errorMsg.classList.add('active');
        return;
    }
    
    localStorage.setItem('userName', name);
    document.getElementById('welcomeModal').classList.remove('active');
    updateDateTime();
    errorMsg.classList.remove('active');
    nameInput.value = '';
});

document.getElementById('nameInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('welcomeSubmitBtn').click();
    }
});

// ========================================
// SETTINGS MODAL
// ========================================

document.getElementById('settingsBtn').addEventListener('click', () => {
    document.getElementById('settingsModal').classList.add('active');
    document.getElementById('settingsNameInput').value = localStorage.getItem('userName') || '';
});

document.getElementById('closeSettingsBtn').addEventListener('click', () => {
    document.getElementById('settingsModal').classList.remove('active');
});

document.getElementById('saveNameBtn').addEventListener('click', () => {
    const newName = document.getElementById('settingsNameInput').value.trim();
    if (newName) {
        localStorage.setItem('userName', newName);
        updateDateTime();
    }
});

document.getElementById('cancelNameBtn').addEventListener('click', () => {
    document.getElementById('settingsNameInput').value = localStorage.getItem('userName') || '';
});

document.getElementById('clearTasksBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all tasks?')) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
});

document.getElementById('clearLinksBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all links?')) {
        links = [];
        saveLinks();
        renderLinks();
    }
});

document.getElementById('resetAppBtn').addEventListener('click', () => {
    if (confirm('This will clear ALL data and restart the app. Continue?')) {
        localStorage.clear();
        location.reload();
    }
});

// ========================================
// TASK INPUT AUTO-EXPAND
// ========================================

const taskInput = document.getElementById('taskInput');

taskInput.addEventListener('input', () => {
    taskInput.style.height = 'auto';
    taskInput.style.height = (taskInput.scrollHeight + 8) + 'px';
});

taskInput.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        document.getElementById('addTaskBtn').click();
    }
});

// ========================================
// ADD TASKS WITH DUPLICATE DETECTION
// ========================================

document.getElementById('addTaskBtn').addEventListener('click', () => {
    const input = taskInput.value;
    const lines = input.split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);
    
    if (lines.length === 0) return;
    
    // Check for duplicates
    const duplicates = [];
    const newTasks = [];
    
    lines.forEach(line => {
        const exists = tasks.some(task => 
            task.name.toLowerCase() === line.toLowerCase()
        );
        
        if (exists) {
            duplicates.push(line);
        } else {
            newTasks.push(line);
        }
    });
    
    if (duplicates.length > 0) {
        // Show duplicate modal
        pendingNewTasks = newTasks;
        showDuplicateModal(duplicates);
    } else {
        // Add all tasks
        addTasksToList(newTasks);
        taskInput.value = '';
        taskInput.style.height = 'auto';
    }
});

function showDuplicateModal(duplicates) {
    const modal = document.getElementById('duplicateModal');
    const list = document.getElementById('duplicateList');
    
    list.innerHTML = '';
    duplicates.forEach(dup => {
        const li = document.createElement('li');
        li.textContent = `"${dup}"`;
        list.appendChild(li);
    });
    
    modal.classList.add('active');
}

document.getElementById('skipDuplicatesBtn').addEventListener('click', () => {
    addTasksToList(pendingNewTasks);
    document.getElementById('duplicateModal').classList.remove('active');
    taskInput.value = '';
    taskInput.style.height = 'auto';
    pendingNewTasks = [];
});

document.getElementById('cancelDuplicatesBtn').addEventListener('click', () => {
    document.getElementById('duplicateModal').classList.remove('active');
    pendingNewTasks = [];
    taskInput.focus();
});

function addTasksToList(taskNames) {
    const now = new Date().toISOString();
    
    taskNames.forEach(name => {
        const task = {
            id: Date.now() + Math.random(),
            name: name,
            done: false,
            addedAt: now,
            doneAt: null
        };
        tasks.push(task);
    });
    
    saveTasks();
    renderTasks();
}

// ========================================
// SORT & FILTER TASKS
// ========================================

document.getElementById('sortDropdown').addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderTasks();
});

document.getElementById('filterToggle').addEventListener('click', () => {
    filterActive = !filterActive;
    const btn = document.getElementById('filterToggle');
    if (filterActive) {
        btn.classList.add('active');
    } else {
        btn.classList.remove('active');
    }
    renderTasks();
});

function sortTasks(tasksArray) {
    const sorted = [...tasksArray];
    
    switch (currentSort) {
        case 'latest':
            sorted.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
            break;
        case 'oldest':
            sorted.sort((a, b) => new Date(a.addedAt) - new Date(b.addedAt));
            break;
        case 'a-z':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'z-a':
            sorted.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'recent-done':
            sorted.sort((a, b) => {
                if (!a.doneAt) return 1;
                if (!b.doneAt) return -1;
                return new Date(b.doneAt) - new Date(a.doneAt);
            });
            break;
        case 'oldest-done':
            sorted.sort((a, b) => {
                if (!a.doneAt) return 1;
                if (!b.doneAt) return -1;
                return new Date(a.doneAt) - new Date(b.doneAt);
            });
            break;
    }
    
    return sorted;
}

// ========================================
// RENDER TASKS
// ========================================

function renderTasks() {
    const taskList = document.getElementById('taskList');
    let displayTasks = filterActive ? tasks.filter(t => !t.done) : tasks;
    displayTasks = sortTasks(displayTasks);
    
    taskList.innerHTML = '';
    
    displayTasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item raised';
        if (task.done) taskItem.classList.add('done');
        taskItem.dataset.id = task.id;
        
        const isMobile = window.innerWidth < 600;
        
        taskItem.innerHTML = `
            <div class="task-content">
                <input type="checkbox" class="task-checkbox" ${task.done ? 'checked' : ''}>
                <div class="task-details">
                    <div class="task-name">${task.name}</div>
                    <input type="text" class="task-edit-input sunken" value="${task.name}">
                </div>
                <div class="task-timestamps">
                    📅 ${formatDate(task.addedAt)} ${formatTime(task.addedAt)}${task.doneAt ? ' | ✅ ' + formatDate(task.doneAt) + ' ' + formatTime(task.doneAt) : ''}
                </div>
                <div class="task-actions">
                    <button class="task-action-btn edit-btn" title="Edit">✏️</button>
                    <button class="task-action-btn delete-btn" title="Delete">🗑️</button>
                </div>
            </div>
        `;
        
        // Checkbox toggle
        const checkbox = taskItem.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => {
            task.done = checkbox.checked;
            task.doneAt = checkbox.checked ? new Date().toISOString() : null;
            saveTasks();
            renderTasks();
        });
        
        // Edit functionality
        const editBtn = taskItem.querySelector('.edit-btn');
        const taskName = taskItem.querySelector('.task-name');
        const editInput = taskItem.querySelector('.task-edit-input');
        
        editBtn.addEventListener('click', () => {
            if (editInput.classList.contains('active')) {
                // Save edit
                const newName = editInput.value.trim();
                if (newName) {
                    task.name = newName;
                    saveTasks();
                    renderTasks();
                }
            } else {
                // Start editing
                taskName.classList.add('editing');
                editInput.classList.add('active');
                editInput.focus();
                editInput.select();
            }
        });
        
        editInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                editBtn.click();
            }
        });
        
        editInput.addEventListener('blur', () => {
            setTimeout(() => {
                taskName.classList.remove('editing');
                editInput.classList.remove('active');
            }, 200);
        });
        
        // Delete functionality
        const deleteBtn = taskItem.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => {
            if (confirm(`Delete task: "${task.name}"?`)) {
                tasks = tasks.filter(t => t.id !== task.id);
                saveTasks();
                renderTasks();
            }
        });
        
        // Click on task name to toggle single row (MOBILE ONLY)
        const taskDetails = taskItem.querySelector('.task-details');
        // Removed slide interaction - using simple table layout now
        
        taskList.appendChild(taskItem);
    });
}

// ========================================
// POMODORO TIMER
// ========================================

function updateTimerDisplay() {
    const minutes = Math.floor(pomoTimeLeft / 60);
    const seconds = pomoTimeLeft % 60;
    document.getElementById('timerDisplay').textContent = 
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

document.getElementById('startBtn').addEventListener('click', () => {
    if (pomoRunning) return;
    
    pomoRunning = true;
    pomoInterval = setInterval(() => {
        pomoTimeLeft--;
        updateTimerDisplay();
        
        if (pomoTimeLeft <= 0) {
            clearInterval(pomoInterval);
            pomoRunning = false;
            alert('Session done! Take a break.');
            pomoTimeLeft = pomoDuration * 60;
            updateTimerDisplay();
        }
    }, 1000);
});

document.getElementById('stopBtn').addEventListener('click', () => {
    if (!pomoRunning) return;
    
    clearInterval(pomoInterval);
    pomoRunning = false;
});

document.getElementById('resetBtn').addEventListener('click', () => {
    clearInterval(pomoInterval);
    pomoRunning = false;
    pomoTimeLeft = pomoDuration * 60;
    updateTimerDisplay();
});

// ========================================
// QUICK LINKS
// ========================================

document.getElementById('addLinkBtn').addEventListener('click', () => {
    const nameInput = document.getElementById('linkNameInput');
    const urlInput = document.getElementById('linkUrlInput');
    
    const name = nameInput.value.trim();
    const url = urlInput.value.trim();
    
    if (!name || !url) {
        alert('Please enter both name and URL');
        return;
    }
    
    // Basic URL validation
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        alert('URL must start with http:// or https://');
        return;
    }
    
    const link = {
        id: Date.now() + Math.random(),
        name: name,
        url: url,
        addedAt: new Date().toISOString()
    };
    
    links.push(link);
    saveLinks();
    renderLinks();
    
    nameInput.value = '';
    urlInput.value = '';
});

document.getElementById('linksSortDropdown').addEventListener('change', (e) => {
    linksSort = e.target.value;
    renderLinks();
});

function sortLinks(linksArray) {
    const sorted = [...linksArray];
    
    switch (linksSort) {
        case 'a-z':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'z-a':
            sorted.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'latest':
            sorted.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
            break;
    }
    
    return sorted;
}

function renderLinks() {
    const linksDisplay = document.getElementById('linksDisplay');
    const sortedLinks = sortLinks(links);
    
    linksDisplay.innerHTML = '';
    
    sortedLinks.forEach(link => {
        const linkPill = document.createElement('div');
        linkPill.className = 'link-pill raised';
        linkPill.innerHTML = `
            <span class="link-name">🔗 ${link.name}</span>
            <button class="link-delete" title="Delete">×</button>
        `;
        
        const linkName = linkPill.querySelector('.link-name');
        linkName.addEventListener('click', () => {
            window.open(link.url, '_blank');
        });
        
        const deleteBtn = linkPill.querySelector('.link-delete');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm(`Delete link: "${link.name}"?`)) {
                links = links.filter(l => l.id !== link.id);
                saveLinks();
                renderLinks();
            }
        });
        
        linksDisplay.appendChild(linkPill);
    });
}

// ========================================
// INITIALIZATION
// ========================================

function init() {
    loadData();
    checkFirstVisit();
    updateDateTime();
    updateTimerDisplay();
    renderTasks();
    renderLinks();
    
    // Update datetime every second
    setInterval(updateDateTime, 1000);
}

// Start the app
init();
