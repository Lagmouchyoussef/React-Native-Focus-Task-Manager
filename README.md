<div align="center">

# Focus Task Manager

### A beginner-friendly mobile app for learning React Native, React hooks, and state management.

<p>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000000" alt="JavaScript">
  <img src="https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19.3">
  <img src="https://img.shields.io/badge/React_Native-0.88-61DAFB?style=flat-square&logo=react&logoColor=000000" alt="React Native 0.88">
  <img src="https://img.shields.io/badge/Expo-SDK_58-000020?style=flat-square&logo=expo&logoColor=white" alt="Expo SDK 58">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License">
</p>

<p>
  <a href="#what-you-will-build">What You Will Build</a> ·
  <a href="#run-the-finished-project">Run the Finished Project</a> ·
  <a href="#build-the-app-from-scratch">Build from Scratch</a> ·
  <a href="#troubleshooting">Troubleshooting</a>
</p>

</div>

---

<details>
<summary>Table of Contents</summary>

- [What You Will Build](#what-you-will-build)
- [Who This Guide Is For](#who-this-guide-is-for)
- [Beginner Glossary](#a-few-words-before-you-start)
- [Technology](#technology)
- [App Architecture](#how-the-app-fits-together)
- [Run the Finished Project](#run-the-finished-project)
- [Build the App from Scratch](#build-the-app-from-scratch)
  - [Step 1: Create an Expo project](#step-1-create-a-blank-expo-project)
  - [Step 2: Add web support](#step-2-add-web-support)
  - [Step 3: Create the components folder](#step-3-create-the-components-folder)
  - [Step 4: Make your first screen](#step-4-make-your-first-screen)
  - [Step 5: Learn state with a counter](#step-5-learn-state-with-a-counter)
  - [Step 6: Build the task form](#step-6-build-the-controlled-task-form)
  - [Step 7: Build a task row](#step-7-build-one-task-row)
  - [Step 8: Add the focus timer](#step-8-add-the-focus-timer)
  - [Step 9: Create the main screen](#step-9-create-the-main-screen-and-task-state)
  - [Step 10: Connect the screen](#step-10-connect-the-screen-to-the-app)
  - [Step 11: Test the app](#step-11-test-the-app-yourself)
- [Understand the React Ideas](#understand-the-most-important-react-ideas)
- [Project Structure](#project-structure)
- [Common Problems and Fixes](#common-problems-and-fixes)
- [Beginner Challenges](#beginner-challenges)
- [Learn More](#learn-more)
- [License](#license)

</details>

---

## What You Will Build

**Focus Task Manager** is a small mobile app for practicing the fundamentals of React Native. You will build a focus timer and an interactive task list, one step at a time.

The finished app can:

- Start, pause, and reset a stopwatch.
- Add tasks using a validated text form.
- Mark tasks complete and delete them.
- Show how many tasks are still unfinished.
- Load two example tasks after a short delay.

The app runs on **Android, iOS, and the web**. It stores tasks in memory, so they reset when the app reloads. This is intentional: the project focuses on React state before adding databases or persistent storage.

<p align="center">
  <img src="assets/screenshots/demo.gif" alt="Animated app demo showing task entry, task creation, and the focus timer" width="660">
</p>

### App Screenshots

| Main screen | Entering a task |
| :---: | :---: |
| <img src="assets/screenshots/overview.png" alt="Main app screen" width="420"> | <img src="assets/screenshots/task-form.png" alt="A valid task entered in the form" width="420"> |

| Task added | Timer running |
| :---: | :---: |
| <img src="assets/screenshots/task-added.png" alt="App after adding a task" width="420"> | <img src="assets/screenshots/timer-running.png" alt="Focus timer running" width="420"> |

## Who This Guide Is For

This guide starts at the beginning. You do not need previous mobile development or React experience. The code examples introduce the JavaScript ideas used in the app as you need them.

## A Few Words Before You Start

| Word | Beginner-friendly meaning |
| :--- | :--- |
| **App** | The program that runs on a phone, tablet, or browser. |
| **Component** | A reusable piece of the screen, written as a JavaScript function. |
| **JSX** | HTML-like syntax used inside React components to describe what the screen looks like. |
| **State** | Data a component remembers. Updating state tells React to show the screen again with the new data. |
| **Props** | Data or functions that a parent component passes to a child component. |
| **Hook** | A React function, such as `useState` or `useEffect`, that gives a component extra abilities. |
| **Variable** | A named value. `const` is used for values that are not reassigned; `let` is used when reassignment is needed. |
| **Array** | An ordered list of values, written with square brackets, such as `['read', 'practice']`. |
| **Object** | A value containing named properties, such as `{ title: 'Read', done: false }`. |
| **Function** | A reusable set of instructions. An arrow function can be written as `value => value + 1`. |
| **`import` / `export`** | `import` brings code in from another file; `export` makes code available to other files. |
| **Package** | Reusable code installed into a project to provide features. Expo and React Native are packages used by this app. |
| **Terminal** | A text-based app where you type commands such as `npm start`. |
| **Development server** | A program that sends your latest app code to a browser or device while you work. |
| **Expo** | Tools that make it easier to create, run, and test React Native apps. |

## Technology

| Technology | What it does in this project |
| :--- | :--- |
| JavaScript | The programming language used for the app. |
| React 19 | Builds the interface from components and hooks. |
| React Native 0.88 | Provides interface elements that work across platforms. |
| Expo SDK 58 | Runs the development server and connects the app to devices. |
| React Native Web | Lets the React Native interface run in a web browser. |

## How the App Fits Together

The main screen owns the task list and passes data or callback functions to smaller components. A callback is simply a function a child can call to ask its parent to do something.

```mermaid
flowchart TD
    App --> TasksScreen
    TasksScreen --> Timer
    TasksScreen --> TaskForm
    TasksScreen --> TaskItem
    TaskForm -->|onAdd| TasksScreen
    TaskItem -->|onToggle / onDelete| TasksScreen
```

## Run the Finished Project

Use these steps if you want to open the existing project before following the tutorial.

### 1. Install the tools

Install the current **Node.js LTS** release from [nodejs.org](https://nodejs.org/). npm is included with Node.js. Install a code editor such as [Visual Studio Code](https://code.visualstudio.com/).

Install **Expo Go** from the App Store or Google Play if you want to test on a physical phone. You can also follow the tutorial using only a web browser.

To check that Node.js and npm are available, open a terminal and run:

```bash
node --version
npm --version
```

Both commands should print a version number.

### 2. Download the project

```bash
git clone https://github.com/Lagmouchyoussef/React-Native-Focus-Task-Manager.git
cd React-Native-Focus-Task-Manager
```

If you do not use Git yet, download the repository as a ZIP file from GitHub, extract it, and open the extracted folder in Visual Studio Code.

### 3. Install project dependencies

```bash
npm ci
```

This downloads the exact package versions listed in `package-lock.json`. Wait for the command to finish before starting Expo.

### 4. Start the app

To open the app in a browser:

```bash
npm run web
```

To start Expo and choose a device:

```bash
npm start
```

Expo displays a QR code in the terminal. Scan it with **Expo Go** on a phone connected to the same Wi-Fi network. You can also use the Expo terminal shortcuts shown on screen. An iOS Simulator requires macOS; on Windows, use a physical device or the web.

If your phone cannot connect over the local network, try:

```bash
npx expo start --tunnel
```

## Build the App from Scratch

The following sections teach you how to create the same app in a new folder. Work through the steps in order, and save each file before continuing.

### Step 1: Create a blank Expo project

First, create or choose a parent folder for your coding projects, such as `Documents/Projects`. In Visual Studio Code, choose **File > Open Folder** and open that parent folder. Then choose **Terminal > New Terminal**. The terminal should open inside the folder you selected.

Create a blank JavaScript app:

```bash
npx create-expo-app@latest FocusTaskManager --template blank
cd FocusTaskManager
```

The command creates a new folder and installs the starter project dependencies. The `blank` template is used here because this app has one screen and does not need a navigation system.

In Visual Studio Code, choose **File > Open Folder** and open the new `FocusTaskManager` folder.

Start the starter app:

```bash
npx expo start
```

To open it in a browser, press `w` in the Expo terminal. To open it on a phone, install Expo Go, scan the QR code, and keep the phone and computer on the same Wi-Fi network. After checking that the starter screen works, stop the server with `Ctrl+C`. You will start it again in Step 4 and keep it running while you edit the app.

### Step 2: Add web support

If you want to run the project in a browser, install the web packages using Expo's version-matched installer:

```bash
npx expo install react-dom react-native-web
```

Use `npx expo install` for Expo and React Native packages. It selects versions compatible with the Expo SDK in your project.

### Step 3: Create the components folder

In Visual Studio Code, open the project folder. In the file explorer, right-click the project and choose **New Folder**. Name it `components`. Add the following files inside it using **New File**:

```text
components/
├── Counter.js
├── TaskForm.js
├── TaskItem.js
├── TasksScreen.js
└── Timer.js
```

Type commands into the terminal. Put the JavaScript code from this guide into the file with the matching name in the Visual Studio Code editor.

The blank Expo template already gives you an `App.js` file. It is the root component: the app starts there and renders the screen you choose.

### Step 4: Make your first screen

Before creating the app features, replace `App.js` with a small screen. This confirms that the project runs and introduces the basic React Native building blocks:

- `View` is a container that holds other screen elements.
- `Text` displays words on the screen.
- `StyleSheet.create` keeps style definitions together.
- `export default` makes the component available to the app entry point.

```jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My first mobile screen</Text>
      <Text>Changes to this file appear in the running app.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
});
```

Save `App.js`. Start the development server again:

```bash
npx expo start
```

Press `w` in the Expo terminal to open the app in a browser. Keep the terminal and browser open while you continue editing. Expo Fast Refresh should update the app whenever you save a file. If you see the two messages, the development environment is ready.

### Step 5: Learn state with a counter

Before creating the task list, make a small counter to see how React state works.

Create `components/Counter.js`:

```jsx
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Counter() {
  const [count, setCount] = useState(0);

  const addThreeUsingSameValue = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const addThreeUsingUpdates = () => {
    setCount(value => value + 1);
    setCount(value => value + 1);
    setCount(value => value + 1);
  };

  return (
    <View style={styles.box}>
      <Text style={styles.value}>{count}</Text>
      <View style={styles.row}>
        <Button title="-1" onPress={() => setCount(value => value - 1)} />
        <Button title="Reset" onPress={() => setCount(0)} />
        <Button title="+1" onPress={() => setCount(value => value + 1)} />
      </View>
      <View style={styles.row}>
        <Button title="+3 (same value)" onPress={addThreeUsingSameValue} />
        <Button title="+3 (functional)" onPress={addThreeUsingUpdates} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: 16, padding: 16 },
  value: { fontSize: 56, fontWeight: 'bold' },
  row: { flexDirection: 'row', gap: 12 },
});
```

To see the counter temporarily, replace the contents of `App.js` with:

```jsx
import React from 'react';
import Counter from './components/Counter';

export default function App() {
  return <Counter />;
}
```

Save the files and look at the app. The `+3 (same value)` button increases the number by one because each call uses the same `count` value from the current render. The functional version receives the latest pending value each time and increases the number by three.

**Key idea:** use `useState` when a value needs to change what the user sees. Call its setter instead of changing a normal variable.

### Step 6: Build the controlled task form

A controlled input gets its displayed value from React state. Every time the user types, `onChangeText` updates that state.

Create `components/TaskForm.js`:

```jsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const isTitleValid = title.trim().length >= 3;

  const submit = () => {
    if (!isTitleValid) return;
    onAdd(title.trim());
    setTitle('');
  };

  return (
    <View style={styles.box}>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="New task (3 characters minimum)"
        onSubmitEditing={submit}
      />
      <Button title="Add" onPress={submit} disabled={!isTitleValid} />
      <Text style={styles.preview}>Preview: {title || '(empty)'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 8, marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#ffffff',
    color: '#1a1a1a',
  },
  preview: { color: '#888888' },
});
```

What the important lines do:

- `useState('')` starts the input with an empty string.
- `value={title}` makes the text box display the current state.
- `onChangeText={setTitle}` updates state when the user types. Pass the function itself; do not write `setTitle(title)` here.
- `title.trim().length >= 3` rejects empty input and titles that are too short.
- `onAdd(title.trim())` sends the valid title to the parent screen.
- `setTitle('')` clears the input after a successful submission.
- `onSubmitEditing={submit}` lets the keyboard submit the form.

The form receives `onAdd` as a **prop**. It does not own the task list; the parent screen will decide what to do with the title.

### Step 7: Build one task row

Each task has an ID, a title, and a completion value:

```js
const exampleTask = {
  id: '1',
  title: 'Review the React Hooks lesson',
  done: false,
};
```

Create `components/TaskItem.js`:

```jsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={styles.row}>
      <Pressable style={styles.area} onPress={() => onToggle(task.id)}>
        <Text style={[styles.text, task.done && styles.done]}>
          {task.done ? '[x] ' : '[ ] '}{task.title}
        </Text>
      </Pressable>
      <Pressable onPress={() => onDelete(task.id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#dddddd',
  },
  area: { flex: 1 },
  text: { fontSize: 16, color: '#1a1a1a' },
  done: { textDecorationLine: 'line-through', color: '#999999' },
  deleteText: { color: '#c62828' },
});
```

`TaskItem` receives a task and two callback props. Pressing the task calls `onToggle`; pressing **Delete** calls `onDelete`. The parent will provide those functions.

### Step 8: Add the focus timer

Create `components/Timer.js`:

```jsx
import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;

    const id = setInterval(() => {
      setSeconds(value => value + 1);
    }, 1000);

    return () => clearInterval(id);
  }, [active]);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  const remainingSeconds = String(seconds % 60).padStart(2, '0');

  const resetTimer = () => {
    setActive(false);
    setSeconds(0);
  };

  return (
    <View style={styles.box}>
      <Text style={styles.time}>
        {minutes}:{remainingSeconds}
      </Text>
      <View style={styles.row}>
        <Button
          title={active ? 'Pause' : 'Start'}
          onPress={() => setActive(value => !value)}
        />
        <Button title="Reset" onPress={resetTimer} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    gap: 8,
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: '#f2f2f2',
  },
  time: { fontSize: 36, fontWeight: 'bold', color: '#1a1a1a' },
  row: { flexDirection: 'row', gap: 12 },
});
```

The timer effect depends on `active`. It starts an interval when the timer is active. When the timer is paused or the component is removed, the cleanup function clears the interval. Without this cleanup, old intervals could continue running in the background.

`String(...).padStart(2, '0')` keeps the display in `MM:SS` format, for example `03:07`.

### Step 9: Create the main screen and task state

The main screen owns the list because it needs to coordinate adding, completing, and deleting tasks. It passes the relevant data and callbacks down to the child components.

Create `components/TasksScreen.js`:

```jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import Timer from './Timer';

export default function TasksScreen() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setTasks([
        { id: '1', title: 'Review the React Hooks lesson', done: false },
        { id: '2', title: 'Complete the lab project', done: true },
      ]);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timeoutId);
  }, []);

  const remaining = tasks.filter(task => !task.done).length;

  useEffect(() => {
    console.log(`${remaining} task(s) remaining`);
  }, [remaining]);

  const addTask = title => {
    const newTask = {
      id: Date.now().toString(),
      title,
      done: false,
    };
    setTasks(currentTasks => [newTask, ...currentTasks]);
  };

  const toggleTask = id => {
    setTasks(currentTasks =>
      currentTasks.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = id => {
    setTasks(currentTasks =>
      currentTasks.filter(task => task.id !== id)
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading tasks...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Focus: {remaining} to do</Text>
      <Timer />
      <TaskForm onAdd={addTask} />
      <FlatList
        data={tasks}
        keyExtractor={task => task.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No tasks yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1a1a1a',
  },
  empty: { color: '#999999', textAlign: 'center', marginTop: 20 },
});
```

Here is what is happening:

1. `tasks` starts as an empty array. `loading` starts as `true`.
2. The first effect waits 1.5 seconds, inserts two example tasks, then hides the loading indicator. Its cleanup cancels the timeout if the screen is removed early.
3. `remaining` is calculated from `tasks`. It is derived data, so it does not need a separate state variable.
4. The second effect logs the remaining count when that count changes.
5. `addTask`, `toggleTask`, and `deleteTask` create new arrays instead of changing the existing array.
6. `FlatList` renders each task using the reusable `TaskItem` component.

**Important:** all hooks must be called before the `if (loading)` early return. Moving a hook below that return can make React report that the component rendered a different number of hooks.

### Step 10: Connect the screen to the app

Replace the contents of the root `App.js` with:

```jsx
import React from 'react';
import TasksScreen from './components/TasksScreen';

export default function App() {
  return <TasksScreen />;
}
```

Save all files. Expo Fast Refresh should update the app automatically. If it does not, reload the app from the Expo terminal.

### Step 11: Test the app yourself

Try each action and compare it with the expected result:

1. Wait for the loading message to disappear. Two example tasks should appear.
2. Confirm that the heading says `Focus: 1 to do`, because one example task is already complete.
3. Type fewer than three non-space characters. The **Add** button should remain disabled.
4. Type a title of at least three characters and press **Add** or submit from the keyboard. The new task should appear at the top and the remaining count should increase.
5. Press a task to toggle completion. Its text should be crossed out and the remaining count should change.
6. Press **Delete** to remove a task.
7. Press **Start**, wait a few seconds, press **Pause**, then press **Reset**.

## Understand the Most Important React Ideas

### State and re-rendering

This does not update the screen:

```js
let count = 0;
count = count + 1;
```

React does not track an ordinary local variable. Use state for values that affect the screen:

```js
const [count, setCount] = useState(0);
setCount(value => value + 1);
```

Calling a state setter tells React to render the component again with the new value.

### Props and callbacks

`TasksScreen` owns the tasks and passes functions to its children:

```jsx
<>
  <TaskForm onAdd={addTask} />
  <TaskItem task={item} onToggle={toggleTask} onDelete={deleteTask} />
</>
```

The child calls the callback when the user interacts with it. This keeps the task list in one place while allowing smaller components to handle their own interface.

### Why state arrays must be replaced

Do not mutate state directly:

```js
tasks.push(newTask);
setTasks(tasks);
```

This reuses the same array. Instead, create a new array:

```js
setTasks(currentTasks => [newTask, ...currentTasks]);
```

The app uses `map` to replace one task and `filter` to remove one. Both return new arrays.

### What `useEffect` does here

| Effect | Dependency list | Purpose |
| :--- | :--- | :--- |
| Initial task loading | `[]` | Runs after the screen first appears; clears its timeout if the screen is removed. |
| Remaining-task log | `[remaining]` | Runs when the number of unfinished tasks changes. |
| Timer interval | `[active]` | Starts or clears the interval when the timer is started or paused. |

An effect is for work that happens outside rendering, such as timers, subscriptions, or network requests. State and derived values should be calculated in the component itself.

## Project Structure

```text
.
├── App.js
├── app.json
├── index.js
├── package.json
├── package-lock.json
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
        ├── demo.gif
        ├── overview.png
        ├── task-form.png
        ├── task-added.png
        └── timer-running.png
```

`App.js` displays `TasksScreen`. The active screen is built from `TaskForm`, `TaskItem`, and `Timer`. `Counter.js` is a separate learning example and is not shown in the finished screen. `RemainingBadge.js`, `ThemeButton.js`, `ThemeContext.js`, and `useTasksStore.js` are placeholders in the existing repository; you do not need to create them to follow this tutorial.

## Common Problems and Fixes

| Problem | Likely reason | What to try |
| :--- | :--- | :--- |
| `node` or `npm` is not recognized | Node.js is not installed or the terminal was opened before installation. | Install Node.js LTS, close and reopen the terminal, then check `node --version`. |
| The app does not open on a phone | The phone cannot reach the development server. | Put both devices on the same Wi-Fi network or try `npx expo start --tunnel`. |
| The screen does not change after typing | The input is not connected to state. | Check `value={title}` and `onChangeText={setTitle}`. |
| The Add button stays disabled | The trimmed title has fewer than three characters. | Enter at least three non-space characters. |
| A task does not appear after adding | The array may have been mutated instead of replaced. | Use `[newTask, ...currentTasks]` in the state setter. |
| The timer speeds up or keeps running after pause | An old interval was not cleared. | Return `() => clearInterval(id)` from the timer effect. |
| React reports “Rendered more hooks than during the previous render” | A hook is below an early return or inside a condition. | Move every hook to the top level of the component. |
| Changes are not visible | Fast Refresh may have stopped or the app may have a runtime error. | Check the terminal, fix the first reported error, then reload the app. |

## Beginner Challenges

Once the app works, try changing one thing at a time:

1. Change the sample task titles.
2. Show a message when there are no tasks.
3. Add a task counter for completed tasks.
4. Add a button that clears completed tasks.
5. Change the timer display to include hours after 60 minutes.
6. Research persistent storage and save tasks between app launches.
7. Add tests for the task-counting and validation logic.

Try each change in a separate step. If something breaks, undo only the last change and compare your code with the working version.

## Learn More

- [Expo SDK 58 documentation](https://docs.expo.dev/versions/v58.0.0/)
- [Create an Expo project](https://docs.expo.dev/get-started/create-a-project/)
- [Set up the Expo development environment](https://docs.expo.dev/get-started/set-up-your-environment/)
- [Start developing with Expo](https://docs.expo.dev/get-started/start-developing/)
- [React Native documentation](https://reactnative.dev/docs/getting-started)
- [React documentation](https://react.dev/learn)

## License

Distributed under the [MIT License](LICENSE).
