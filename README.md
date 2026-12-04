<div align="center">

# Focus Task Manager

### A mobile app for exploring React hooks through a focus timer and task list.

<p>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000000" alt="JavaScript">
  <img src="https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19.3">
  <img src="https://img.shields.io/badge/React_Native-0.88-61DAFB?style=flat-square&logo=react&logoColor=000000" alt="React Native 0.88">
  <img src="https://img.shields.io/badge/Expo-SDK_58-000020?style=flat-square&logo=expo&logoColor=white" alt="Expo SDK 58">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License">
</p>

<p>
  <a href="#features">Features</a> ·
  <a href="#demo">Demo</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#architecture">Architecture</a>
</p>

</div>

---

## Overview

**Focus Task Manager** is a learning project built with React Native and Expo. It demonstrates React hooks and state management through a simple interface for tracking tasks and running a focus timer.

The app runs on **iOS, Android, and the web**. Tasks are stored in memory for the current session and reset when the app reloads.

## Features

- **Focus timer**: start, pause, and reset an `MM:SS` stopwatch.
- **Task management**: add tasks, toggle completion, and delete tasks.
- **Input validation**: task titles must contain at least three non-whitespace characters.
- **Live task count**: remaining tasks are derived from the current task list.
- **Simulated initial loading**: two sample tasks appear after a short delay.
- **Learning example**: `Counter.js` demonstrates functional state updates.

## Demo

The animated GIF below shows task entry, task creation, and the focus timer in action.

<p align="center">
  <img src="assets/screenshots/demo.gif" alt="Animated demo of the task form and focus timer" width="660">
</p>

### Screenshots

| Main screen | Task entry |
| :---: | :---: |
| <img src="assets/screenshots/overview.png" alt="Main screen with the timer and task form" width="420"> | <img src="assets/screenshots/task-form.png" alt="Task form with a valid title entered" width="420"> |

| Task added | Timer running |
| :---: | :---: |
| <img src="assets/screenshots/task-added.png" alt="App state after adding a task" width="420"> | <img src="assets/screenshots/timer-running.png" alt="Focus timer running at one second" width="420"> |

## Tech Stack

| Technology | Purpose |
| :--- | :--- |
| JavaScript | Application language |
| React 19 | Components and hooks (`useState`, `useEffect`) |
| React Native 0.88 | Cross-platform user interface |
| Expo SDK 58 | Development server and app runtime |
| React Native Web | Browser support |

## Installation

### Prerequisites

- Node.js and npm
- Expo Go on an iOS or Android device, or a web browser

### Clone and install

```bash
git clone https://github.com/Lagmouchyoussef/React-Native-Focus-Task-Manager.git
cd React-Native-Focus-Task-Manager
npm ci
```

Start the web app:

```bash
npm run web
```

Start Expo for a device or emulator:

```bash
npm start
```

The `npm run android` and `npm run ios` scripts start Expo for the respective platform. See the [Expo SDK 58 documentation](https://docs.expo.dev/versions/v58.0.0/) for configuration details.

## Architecture

```mermaid
flowchart TD
    App --> TasksScreen
    TasksScreen --> Timer
    TasksScreen --> TaskForm
    TasksScreen --> TaskItem
    TaskForm -->|onAdd| TasksScreen
    TaskItem -->|onToggle / onDelete| TasksScreen
```

### Project Structure

```text
.
├── App.js
├── app.json
├── index.js
├── package.json
├── README.md
├── LICENSE
├── components/
│   ├── Counter.js
│   ├── TaskForm.js
│   ├── TaskItem.js
│   ├── TasksScreen.js
│   ├── Timer.js
│   ├── RemainingBadge.js
│   └── ThemeButton.js
├── context/
│   └── ThemeContext.js
├── store/
│   └── useTasksStore.js
└── assets/
    └── screenshots/
```

`TasksScreen` is the main screen and manages the in-memory task list. `TaskForm`, `TaskItem`, and `Timer` are its active components. `Counter.js` is a standalone example. `RemainingBadge.js`, `ThemeButton.js`, `ThemeContext.js`, and `useTasksStore.js` are extension placeholders and are not used by the current screen.

## React Concepts Demonstrated

- **`useState`** for task data, text input, and elapsed time.
- **Immutable updates** using `map`, `filter`, and functional state setters.
- **`useEffect`** for simulated loading and timer behavior.
- **Effect cleanup** with `clearTimeout` and `clearInterval`.
- **`FlatList`** for rendering tasks.

## License

Distributed under the [MIT License](LICENSE).
