document.addEventListener('DOMContentLoaded', () => {
    // UI Containers
    const loginContainer = document.getElementById('login-container');
    const dashboardContainer = document.getElementById('dashboard-container');
    const lockScreen = document.getElementById('lock-screen');

    // Forms & Buttons
    const loginForm = document.getElementById('login-form');
    const logoutBtn = document.getElementById('logout-btn');
    const submitBtn = document.getElementById('submit-btn');
    const unlockBtn = document.getElementById('unlock-btn');
    const clearLogsBtn = document.getElementById('clear-logs');

    // Simulation Settings Toggles
    const strictModeToggle = document.getElementById('strict-mode-toggle');
    const blurModeToggle = document.getElementById('blur-mode-toggle');

    // Display Fields
    const logsContainer = document.getElementById('logs-container');
    const sessionTimer = document.getElementById('session-timer');
    const violationTriggerDisplay = document.getElementById('violation-trigger');
    const violationTimeDisplay = document.getElementById('violation-time');

    // Session State
    let isSessionActive = false;
    let timerInterval = null;
    let secondsElapsed = 0;

    // --- Helper Functions ---
    function formatTime(totalSeconds) {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    function addLogEntry(message, type = 'info') {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        
        const entry = document.createElement('div');
        entry.classList.add('log-entry');
        
        if (type === 'warn') entry.classList.add('log-warn');
        if (type === 'error') entry.classList.add('log-error');

        entry.innerHTML = `<span class="log-time">[${timeStr}]</span><span class="log-info">${message}</span>`;
        logsContainer.appendChild(entry);
        
        // Scroll to the bottom of logs
        logsContainer.scrollTop = logsContainer.scrollHeight;
    }

    function triggerViolation(reason, details) {
        if (!isSessionActive) return;

        addLogEntry(`VIOLATION TRIGGERED: ${reason} - ${details}`, 'error');

        // Check if strict mode is active
        if (strictModeToggle.checked) {
            terminateSession(reason);
        } else {
            addLogEntry('Strict Mode is disabled. Violation logged, but session continues.', 'warn');
        }
    }

    function startSession(username) {
        isSessionActive = true;
        secondsElapsed = 0;
        sessionTimer.textContent = '00:00';
        
        // Clear previous logs
        logsContainer.innerHTML = '';
        addLogEntry(`Session initialized for user: ${username}`);
        addLogEntry('Focus tracking active. Try changing tabs, clicking on other apps, or opening DevTools.');

        // Hide login and show dashboard
        loginContainer.classList.remove('active');
        dashboardContainer.classList.add('active');

        // Start timer
        timerInterval = setInterval(() => {
            secondsElapsed++;
            sessionTimer.textContent = formatTime(secondsElapsed);
        }, 1000);
    }

    function terminateSession(reason) {
        isSessionActive = false;
        clearInterval(timerInterval);

        // Populate lock screen information
        const now = new Date();
        violationTriggerDisplay.textContent = reason;
        violationTimeDisplay.textContent = now.toTimeString().split(' ')[0];

        // Show lock screen overlay
        lockScreen.classList.add('active');
    }

    function exitToLogin() {
        // Hide lock screen and dashboard, show login
        lockScreen.classList.remove('active');
        dashboardContainer.classList.remove('active');
        loginContainer.classList.add('active');

        // Reset inputs
        loginForm.reset();
    }

    // --- Core Browser Focus & Tab Visibility Event Listeners ---

    // 1. PAGE VISIBILITY API (Detects switching tabs, minimizing window)
    document.addEventListener('visibilitychange', () => {
        if (!isSessionActive) return;

        const state = document.visibilityState;
        addLogEntry(`Visibility State changed to: ${state}`, 'warn');

        if (state === 'hidden') {
            triggerViolation('Page Hidden (Tab Switch or Minimized)', 'visibilitychange event captured.');
        }
    });

    // 2. WINDOW BLUR (Detects clicking outside window, DevTools focus, OS system dialogs)
    window.addEventListener('blur', () => {
        if (!isSessionActive) return;
        
        addLogEntry('Browser window lost focus (Blur Event)', 'warn');

        if (blurModeToggle.checked) {
            triggerViolation('Window Blur (Lost Focus)', 'User clicked outside the browser window or opened developer controls.');
        }
    });

    // 3. WINDOW FOCUS (Detects when user returns)
    window.addEventListener('focus', () => {
        if (!isSessionActive) return;
        addLogEntry('Browser window regained focus (Focus Event)', 'info');
    });

    // --- UI Interactions ---

    // Handle Login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        startSession(username);
    });

    // Handle Safe Exit / Logout
    logoutBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to end the exam? Your progress will be saved.')) {
            isSessionActive = false;
            clearInterval(timerInterval);
            exitToLogin();
        }
    });

    // Submit mock exam answers
    submitBtn.addEventListener('click', () => {
        alert('Exam submitted successfully! No focus violations caused session termination.');
        isSessionActive = false;
        clearInterval(timerInterval);
        exitToLogin();
    });

    // Unlock / Reset Button
    unlockBtn.addEventListener('click', () => {
        exitToLogin();
    });

    // Clear log screen
    clearLogsBtn.addEventListener('click', () => {
        logsContainer.innerHTML = '';
        addLogEntry('Logs cleared by user.');
    });
});
