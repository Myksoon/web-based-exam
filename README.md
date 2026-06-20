# 🔒 Secure Assessment Portal - Focus Simulation

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

A local mock web application designed to simulate proctored exam behavior. This project demonstrates how modern assessment platforms detect and handle user focus loss, tab switching, and window minimization to maintain testing integrity during online exams.

## 🌟 Features

- **Real-time Focus Detection:** Uses the Page Visibility API (`document.visibilityState`) and Window Blur events (`window.onblur`) to detect when a user leaves the exam environment.
- **Strict Focus Mode:** Toggleable settings to determine if focus loss should immediately terminate the session or simply log a warning.
- **Live Event Logger:** An interactive dashboard that tracks and logs user actions, browser state changes, and violation triggers in real-time.
- **Modern Glassmorphism UI:** A sleek, responsive user interface built with Vanilla CSS3, featuring glowing backgrounds and frosted glass components.
- **Session Simulation:** Includes a functional mock login screen, an active exam timer, and a sample quiz interface to complete the assessment experience.

## 🚀 Getting Started

Since this is a client-side vanilla web application, no complex build tools or servers are required.

### Prerequisites

All you need is a modern web browser (Google Chrome, Mozilla Firefox, Safari, Edge, etc.).

### Installation & Usage

1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/your-username/exam-focus-simulation.git
   ```
2. Navigate to the project directory:
   ```bash
   cd exam-focus-simulation
   ```
3. Open `index.html` directly in your web browser, or use a tool like Live Server in VS Code.
4. Log in using any sample credentials to start the mock exam session.
5. Try opening a new tab, minimizing the window, or clicking outside the browser to see the focus detection in action!

## 🧠 Technical Implementation

The core of the simulation relies on two fundamental Web APIs configured inside `app.js`:

### 1. Page Visibility API
Detects when the user switches to a different browser tab or minimizes the entire browser window.
```javascript
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
        // Trigger violation logic (Tab Switch or Minimized)
    }
});
```

### 2. Window Blur Event
Detects when the browser window loses focus (e.g., clicking on another desktop application, opening OS dialogs, or opening browser Developer Tools).
```javascript
window.addEventListener('blur', () => {
    // Trigger focus loss violation
});
```

## 🛠️ Built With

- **HTML5:** Semantic structure and layout.
- **Vanilla CSS3:** Custom styling, CSS variables, transitions, and glassmorphic UI elements.
- **Vanilla JavaScript (ES6+):** Application logic, timer management, DOM manipulation, and event handling.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.
