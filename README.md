# QuizMaster Pro 🚀

<div align="center">

**A visually stunning, feature-rich quiz application built with React and Tailwind CSS.**

</div>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
</p>

![QuizMaster Pro Screenshot](https://i.imgur.com/example.png) 

---
### **Table of Contents**
* [About The Project](#about-the-project)
* [Key Features](#key-features-✨)
* [Tech Stack](#tech-stack-💻)
* [Getting Started](#getting-started-🛠️)
  * [Prerequisites](#prerequisites)
  * [Installation & Setup](#installation--setup)
* [Project Structure](#project-structure-📁)
* [Customization](#customization-🎨)
* [License](#license-📜)

---
## About The Project
**QuizMaster Pro** is a modern web-based quiz game designed to provide an engaging and dynamic user experience. It features multiple difficulty levels, a countdown timer for each question, and persistent high-score tracking. The application is built as a single-page application using React, with a focus on a beautiful, responsive user interface.

---
## Key Features ✨
* **Difficulty Selection:** Choose between **Easy** 🧘‍♂️, **Medium** 🤔, and **Hard** 🧠 difficulty levels.
* **Timed Questions:** A 30-second timer adds a layer of challenge to each question.
* **Full User Control:** Intuitive navigation with **Next** ➡️, **Skip** ⏩, **Submit** ✨, and **Home** 🏠 buttons.
* **Instant Results:** View your score, percentage, and performance-based feedback immediately after the quiz.
* **Answer Review:** Go through your answers after completion to see the correct solutions and learn.
* **High Score Tracking:** Your top 10 scores are automatically saved to your browser's local storage.
* **Stunning UI:** A unique "Cosmic Glow" theme with frosted glass effects and glowing elements.

---
## Tech Stack 💻
* **[React.js](https://react.dev/)**: A JavaScript library for building user interfaces.
* **[Vite](https://vitejs.dev/)**: A modern, fast frontend build tool.
* **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
* **[React Router DOM](https://reactrouter.com/)**: For client-side routing and navigation.

---
## Getting Started 🛠️
Follow these steps to get a local copy of the project up and running.

### **Prerequisites**
Make sure you have Node.js and npm installed on your machine.
* **Node.js** (v18 or newer is recommended)
* **npm** (Node Package Manager)

### **Installation & Setup**
1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/your-username/quizmaster-pro.git](https://github.com/your-username/quizmaster-pro.git)
    ```

2.  **Navigate to the project directory:**
    ```sh
    cd quizmaster-pro
    ```

3.  **Install NPM packages:**
    ```sh
    npm install
    ```

4.  **Start the development server:**
    ```sh
    npm run dev
    ```
The application will now be running on `http://localhost:5173` (or the next available port).

---
## Project Structure 📁
quizmaster-pro/
├── public/
│   └── questions.json  # All quiz questions are stored here
├── src/
│   ├── App.jsx         # Main application component with all logic
│   └── index.css       # Global CSS styles
├── index.html          # Main HTML entry point
├── package.json        # Project dependencies and scripts
└── README.md           # You are here!
---
## Customization 🎨
### **Editing Quiz Content**
You can easily change the quiz questions, options, and answers by editing the **`public/questions.json`** file. The application will automatically fetch the updated content. Just be sure to follow the existing JSON structure.

### **Changing the Theme**
The visual theme is controlled entirely by Tailwind CSS utility classes within the **`src/App.jsx`** file. You can modify colors, spacing, shadows, and other styles by changing the `className` props on the JSX elements.

---
## License 📜
Distributed under the MIT License. See `LICENSE` for more information.