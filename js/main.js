

// Global State
let quizState = {
    isActive: false,
    currentQuestionIndex: 0,
    selectedQuestions: [],
    userAnswers: {},
    score: 0,
    timeRemaining: 300,
    timerInterval: null,
    currentUser: null
};

let tasks = [];
let currentFilter = 'all';

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    loadTasks();
    renderTasks();
    checkUserLogin();
    updateUserInterface();
});

window.addEventListener('load', () => {
    checkUserLogin();
    loadTasks();
    renderTasks();
    updateUserInterface();
});

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Quiz page listener
    document.getElementById('quiz-tab').addEventListener('change', () => {
        if (!quizState.isActive) {
            document.getElementById('quizStartScreen').style.display = 'flex';
            document.getElementById('quizContent').style.display = 'none';
            document.getElementById('quizFooter').style.display = 'none';
        } else {
            document.getElementById('quizStartScreen').style.display = 'none';
            document.getElementById('quizContent').style.display = 'block';
            document.getElementById('quizFooter').style.display = 'flex';
            renderCurrentQuestion();
        }
    });

    // Close modal
    const modal = document.getElementById('resultModal');
    const closeBtn = document.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'info') {
    const container = document.getElementById('notificationContainer');
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    container.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ============================================
// USER AUTHENTICATION
// ============================================

// Check if user is logged in
function checkUserLogin() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        try {
            quizState.currentUser = JSON.parse(userData);
            return true;
        } catch (e) {
            localStorage.removeItem('currentUser');
            return false;
        }
    }
    return false;
}

// Update user interface based on login status
function updateUserInterface() {
    const userInfo = document.getElementById('userInfo');
    const loginNav = document.getElementById('loginNav');
    const signupNav = document.getElementById('signupNav');

    if (quizState.currentUser) {
        document.getElementById('userName').textContent = quizState.currentUser.name;
        userInfo.style.display = 'flex';
        loginNav.style.display = 'none';
        signupNav.style.display = 'none';
    } else {
        userInfo.style.display = 'none';
        loginNav.style.display = 'block';
        signupNav.style.display = 'block';
    }
}

// Logout function
function logout() {
    quizState.currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserInterface();
    showNotification('✅ Logged out successfully', 'info');
    document.getElementById('home-tab').checked = true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// STORAGE FUNCTIONS
// ============================================

// Save Tasks to LocalStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load Tasks from LocalStorage
function loadTasks() {
    const saved = localStorage.getItem('tasks');
    tasks = saved ? JSON.parse(saved) : [];
}
