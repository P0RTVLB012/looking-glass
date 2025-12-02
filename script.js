// DOM Elements
const views = document.querySelectorAll('.view');
const dockItems = document.querySelectorAll('.dock-item');
const timeDisplay = document.getElementById('time-display');
const dateDisplay = document.getElementById('date-display');
const welcomeMessage = document.getElementById('welcome-message');
const weatherInfo = document.getElementById('weather-info');
const todoList = document.querySelector('.todo-list');
const newTodoInput = document.getElementById('new-todo');
const addTodoBtn = document.getElementById('add-todo-btn');
const notesContent = document.getElementById('notes-content');
const prevMonthBtn = document.getElementById('prev-month');
const nextMonthBtn = document.getElementById('next-month');
const currentMonthYear = document.getElementById('current-month-year');
const calendarGrid = document.querySelector('.calendar-grid');

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    initializeDashboard();
    setupEventListeners();
    updateDateTime();
    setInterval(updateDateTime, 1000); // Update time every second
    updateWeather();
});

function initializeDashboard() {
    // Set default active view to homepage
    showView('homepage');
    
    // Initialize with default user name
    welcomeMessage.textContent = `Welcome User`;
    
    // Load saved data if available
    loadSavedData();
    
    // Initialize calendar
    updateCalendar();
}

function setupEventListeners() {
    // Dock item click events
    dockItems.forEach(item => {
        item.addEventListener('click', () => {
            const app = item.getAttribute('data-app');
            showView(app);
            
            // Update active dock item
            dockItems.forEach(dockItem => {
                dockItem.classList.remove('active');
            });
            item.classList.add('active');
        });
    });
    
    // To-do list events
    addTodoBtn.addEventListener('click', addTodoItem);
    newTodoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodoItem();
        }
    });
    
    // Notes app events
    notesContent.addEventListener('input', saveNotes);
    
    // Calendar events
    prevMonthBtn.addEventListener('click', () => changeMonth(-1));
    nextMonthBtn.addEventListener('click', () => changeMonth(1));
    
    // Settings events
    document.getElementById('user-name').addEventListener('input', saveSettings);
    document.getElementById('timezone').addEventListener('change', saveSettings);
    document.getElementById('location').addEventListener('input', saveSettings);
    document.getElementById('background').addEventListener('change', saveSettings);
    document.getElementById('theme').addEventListener('input', changeTheme);
}

// View management
function showView(viewId) {
    views.forEach(view => {
        view.classList.remove('active');
    });
    
    const viewToShow = document.getElementById(viewId);
    if (viewToShow) {
        viewToShow.classList.add('active');
        
        // Special handling for calendar view
        if (viewId === 'calendar-app') {
            updateCalendar();
        }
    }
}

// Time and date updates
function updateDateTime() {
    const now = new Date();
    
    // Update time display
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
    
    // Update date display
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = now.toLocaleDateString('en-US', options);
}

// To-do list functionality
function addTodoItem() {
    const text = newTodoInput.value.trim();
    if (text) {
        const todoId = 'todo_' + Date.now();
        const todoItem = document.createElement('div');
        todoItem.className = 'todo-item';
        todoItem.innerHTML = `
            <input type="checkbox" id="${todoId}">
            <label for="${todoId}">${text}</label>
        `;
        
        // Add event listener to save checkbox state
        const checkbox = todoItem.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', saveTodos);
        
        todoList.appendChild(todoItem);
        newTodoInput.value = '';
        saveTodos();
    }
}

function saveTodos() {
    const todos = [];
    const todoItems = document.querySelectorAll('.todo-item');
    
    todoItems.forEach(item => {
        const checkbox = item.querySelector('input[type="checkbox"]');
        const label = item.querySelector('label');
        todos.push({
            text: label.textContent,
            checked: checkbox.checked
        });
    });
    
    localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos() {
    const savedTodos = JSON.parse(localStorage.getItem('todos') || '[]');
    
    todoList.innerHTML = '';
    savedTodos.forEach((todo, index) => {
        const todoId = 'todo_' + (Date.now() + index);
        const todoItem = document.createElement('div');
        todoItem.className = 'todo-item';
        todoItem.innerHTML = `
            <input type="checkbox" id="${todoId}" ${todo.checked ? 'checked' : ''}>
            <label for="${todoId}">${todo.text}</label>
        `;
        
        // Add event listener to save checkbox state
        const checkbox = todoItem.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', saveTodos);
        
        todoList.appendChild(todoItem);
    });
}

// Notes functionality
function saveNotes() {
    localStorage.setItem('notesContent', notesContent.value);
}

function loadNotes() {
    const savedNotes = localStorage.getItem('notesContent') || '';
    notesContent.value = savedNotes;
}

// Calendar functionality
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

function updateCalendar() {
    // Update month/year display
    const monthNames = ["January", "February", "March", "April", "May", "June",
                        "July", "August", "September", "October", "November", "December"];
    currentMonthYear.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    
    // Clear existing calendar days (except headers)
    const existingDays = document.querySelectorAll('.calendar-day');
    existingDays.forEach(day => day.remove());
    
    // Get first day of month and number of days in month
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    // Calculate starting day of week (0 = Sunday, 1 = Monday, etc.)
    const startDay = firstDay.getDay();
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'calendar-day';
        calendarGrid.appendChild(emptyCell);
    }
    
    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'calendar-day';
        dayCell.textContent = day;
        
        // Highlight current day
        const today = new Date();
        if (day === today.getDate() && 
            currentMonth === today.getMonth() && 
            currentYear === today.getFullYear()) {
            dayCell.classList.add('current');
        }
        
        dayCell.addEventListener('click', () => {
            // You can add functionality for selecting a date here
            console.log(`Selected date: ${currentYear}-${currentMonth+1}-${day}`);
        });
        
        calendarGrid.appendChild(dayCell);
    }
}

function changeMonth(change) {
    currentMonth += change;
    
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    
    updateCalendar();
}

// Settings functionality
function saveSettings() {
    const settings = {
        name: document.getElementById('user-name').value,
        timezone: document.getElementById('timezone').value,
        location: document.getElementById('location').value,
        background: document.getElementById('background').value
    };
    
    localStorage.setItem('dashboardSettings', JSON.stringify(settings));
    updateWelcomeMessage();
    changeBackground();
}

function loadSettings() {
    const savedSettings = JSON.parse(localStorage.getItem('dashboardSettings') || '{}');
    
    if (savedSettings.name) {
        document.getElementById('user-name').value = savedSettings.name;
    }
    if (savedSettings.timezone) {
        document.getElementById('timezone').value = savedSettings.timezone;
    }
    if (savedSettings.location) {
        document.getElementById('location').value = savedSettings.location;
    }
    if (savedSettings.background) {
        document.getElementById('background').value = savedSettings.background;
    }
    
    updateWelcomeMessage();
    changeBackground();
}

function updateWelcomeMessage() {
    const name = document.getElementById('user-name').value || 'User';
    welcomeMessage.textContent = `Welcome ${name} - the weather is ${weatherInfo.textContent.split('is ')[1] || 'loading...'} and the time is ${timeDisplay.textContent}`;
}

function changeTheme() {
    const themeColor = document.getElementById('theme').value;
    
    // Store the theme in localStorage
    localStorage.setItem('themeColor', themeColor);
    
    // Update CSS variables for theme color
    document.documentElement.style.setProperty('--theme-color', themeColor);
    
    // Update glassmorphism elements to use the theme color
    const glassElements = document.querySelectorAll('.glassmorphism');
    glassElements.forEach(el => {
        el.style.borderColor = `rgba(${hexToRgb(themeColor)}, 0.18)`;
    });
}

function hexToRgb(hex) {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
        `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
        : null;
}

function changeBackground() {
    const background = document.getElementById('background').value;
    const body = document.body;
    
    switch(background) {
        case 'nature':
            body.style.background = 'linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)';
            break;
        case 'space':
            body.style.background = 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)';
            break;
        case 'abstract':
            body.style.background = 'linear-gradient(135deg, #834d9b 0%, #d04ed6 100%)';
            break;
        default:
            // Default gradient
            body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
}

function loadTheme() {
    const savedTheme = localStorage.getItem('themeColor');
    if (savedTheme) {
        document.getElementById('theme').value = savedTheme;
        document.documentElement.style.setProperty('--theme-color', savedTheme);
    }
}

// Load all saved data
function loadSavedData() {
    loadTodos();
    loadNotes();
    loadSettings();
    loadTheme();
}

// Weather API integration (using OpenWeatherMap - requires API key)
async function updateWeather() {
    const location = document.getElementById('location').value || 'London';
    
    // Note: This is an example. For production, you'll need to sign up for an API key at OpenWeatherMap
    // For now, we'll simulate weather data
    const weatherCondition = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Windy', 'Snowy'];
    const randomWeather = weatherCondition[Math.floor(Math.random() * weatherCondition.length)];
    
    // Simulate weather data for demonstration
    weatherInfo.textContent = `The weather is ${randomWeather} in ${location}`;
    
    // Update welcome message with current weather
    updateWelcomeMessage();
    
    // Uncomment this section when you have an API key
    /*
    try {
        const API_KEY = 'YOUR_API_KEY'; // Replace with your actual API key
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`);
        const data = await response.json();
        
        weatherInfo.textContent = `The weather is ${data.weather[0].main} in ${location}, ${Math.round(data.main.temp)}°C`;
        updateWelcomeMessage();
    } catch (error) {
        console.error('Error fetching weather:', error);
        weatherInfo.textContent = `Weather data unavailable for ${location}`;
        updateWelcomeMessage();
    }
    */
}

// Update weather periodically
setInterval(updateWeather, 600000); // Update every 10 minutes